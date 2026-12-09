"use client";

import { useMemo, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import {
  ArrowUpRight,
  Box,
  Building2,
  Check,
  ChevronDown,
  Clock3,
  Compass,
  Copy,
  Crosshair,
  LoaderCircle,
  Mail,
  Map as MapIcon,
  MapPin,
  Minus,
  Navigation,
  Navigation2,
  Phone,
  Plus,
  RotateCw,
} from "lucide-react";
import type { SiteAddress, SiteContact } from "../../lib/site-contact";
import { parseDays, useStudioStatus } from "../layout/StudioClock";
import styles from "./studio-directions.module.css";

/* ---------- Distance & arrival estimate (in the visitor's browser only) ---------- */

type Trip = { km: number; minutes: number; arrival: string };
type Locate = { state: "idle" | "locating" | "denied" | "unavailable" } | { state: "done"; trip: Trip };

/** Straight-line distance in km between two positions (haversine). */
function haversineKm(lat1: number, lng1: number, lat2: number, lng2: number) {
  const rad = Math.PI / 180;
  const dLat = (lat2 - lat1) * rad;
  const dLng = (lng2 - lng1) * rad;
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(lat1 * rad) * Math.cos(lat2 * rad) * Math.sin(dLng / 2) ** 2;
  return 6371 * 2 * Math.asin(Math.sqrt(a));
}

/** Rough road trip: roads run ~35% longer than the straight line; city ~26 km/h, highway ~55 km/h. */
function estimateTrip(straightKm: number, now = new Date()): Trip {
  const km = straightKm * 1.35;
  const minutes = Math.round((km / (km > 60 ? 55 : 26)) * 60 + 3);
  const arrival = new Date(now.getTime() + minutes * 60_000).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hourCycle: "h23" });
  return { km, minutes, arrival };
}

const formatKm = (km: number) => (km < 10 ? km.toFixed(1) : Math.round(km).toLocaleString("en-IN"));
const formatMinutes = (m: number) => (m < 60 ? `${m}` : `${Math.floor(m / 60)}h ${m % 60}`);

const WEEK = [
  { i: 1, short: "M", name: "Monday" },
  { i: 2, short: "T", name: "Tuesday" },
  { i: 3, short: "W", name: "Wednesday" },
  { i: 4, short: "T", name: "Thursday" },
  { i: 5, short: "F", name: "Friday" },
  { i: 6, short: "S", name: "Saturday" },
  { i: 0, short: "S", name: "Sunday" },
];

/* ---------- 3D city (illustrative) ---------- */

/** The route on the 760×760 ground plane; the arrow drives along it (CSS offset-path uses the same path). */
const ROUTE = "M140 640V480H520V300H596";

/** Buildings on the ground plane: x, y, width, depth (px) and height (px). */
const BUILDINGS: [number, number, number, number, number][] = [
  [20, 20, 90, 70, 40], [170, 15, 60, 80, 70], [245, 20, 60, 60, 30], [360, 20, 130, 75, 55], [550, 20, 100, 70, 45], [700, 20, 50, 80, 60],
  [20, 150, 90, 120, 60], [170, 150, 130, 55, 35], [170, 222, 60, 55, 90], [245, 222, 55, 55, 45], [360, 150, 60, 120, 80], [435, 150, 55, 60, 40], [700, 150, 50, 110, 50],
  [20, 330, 90, 60, 35], [20, 405, 90, 55, 50], [360, 330, 130, 60, 50], [360, 405, 60, 55, 30], [555, 330, 95, 120, 70], [700, 330, 50, 120, 40],
  [20, 510, 90, 100, 45], [170, 510, 60, 100, 30], [245, 510, 55, 50, 60], [360, 510, 130, 100, 40], [550, 510, 100, 100, 55],
  [20, 670, 90, 70, 30], [170, 670, 130, 70, 45], [360, 670, 130, 70, 35], [550, 670, 100, 70, 40],
];
/** The studio building, in red, beside the end of the route. */
const STUDIO: [number, number, number, number, number] = [555, 160, 95, 105, 64];

function Building({ b, studio }: { b: [number, number, number, number, number]; studio?: boolean }) {
  const [x, y, w, d, h] = b;
  return (
    <div className={styles.bld} data-studio={studio || undefined} style={{ left: x, top: y, width: w, height: d, "--h": `${h}px` } as CSSProperties}>
      <i className={styles.top} />
      <i className={styles.south} />
      <i className={styles.north} />
      <i className={styles.east} />
      <i className={styles.west} />
    </div>
  );
}

const DEFAULT_CAMERA = { tilt: 56, spin: -24, zoom: 1 };
type Camera = typeof DEFAULT_CAMERA;

function City3D({ camera, trip }: { camera: Camera; trip: Trip | null }) {
  const style = { "--tilt": `${camera.tilt}deg`, "--spin": `${camera.spin}deg`, "--zoom": camera.zoom } as CSSProperties;
  return (
    <div className={styles.plane} style={style}>
      <svg className={styles.ground} viewBox="0 0 760 760" aria-hidden="true">
        <rect x="153" y="313" width="164" height="154" rx="10" className={styles.park} />
        <g className={styles.roads}>
          <path d="M-400 120H1160M-400 300H1160M-400 480H1160M-400 640H1160M140-400V1160M330-400V1160M520-400V1160M680-400V1160" />
        </g>
        <path d="M-400 120H1160M-400 300H1160M-400 480H1160M-400 640H1160M140-400V1160M330-400V1160M520-400V1160M680-400V1160" className={styles.lanes} />
        <path d={ROUTE} className={styles.routeGlow} />
        <path d={ROUTE} className={styles.route} />
        <path d={ROUTE} className={styles.routeFlow} />
        <circle cx="140" cy="640" r="11" className={styles.startDot} />
        <circle cx="596" cy="300" r="14" className={styles.endRing} />
      </svg>

      {BUILDINGS.map((b) => <Building key={`${b[0]}-${b[1]}`} b={b} />)}
      <Building b={STUDIO} studio />

      {/* The navigation arrow, lying flat on the road */}
      <span className={styles.puck} style={{ offsetPath: `path("${ROUTE}")` }}><Navigation2 size={20} fill="currentColor" aria-hidden="true" /></span>

      {/* Billboards stand up and always face the viewer */}
      <div className={styles.billboard} style={{ left: STUDIO[0] + STUDIO[2] / 2, top: STUDIO[1] + STUDIO[3] / 2, "--lift": `${STUDIO[4]}px` } as CSSProperties}>
        <span className={styles.pin}><MapPin size={18} aria-hidden="true" /></span>
        <span className={styles.pinLabel}>MECATRONIX</span>
      </div>
      <div className={styles.billboard} style={{ left: 140, top: 640, "--lift": "0px" } as CSSProperties}>
        <span className={styles.youLabel}>{trip ? `You · ${formatKm(trip.km)} km` : "You"}</span>
      </div>
    </div>
  );
}

/* ---------- Section ---------- */

export function StudioDirections({ contact }: { contact: SiteContact }) {
  const [view, setView] = useState<"3d" | "map">("3d");
  const [camera, setCamera] = useState<Camera>(DEFAULT_CAMERA);
  const [dragging, setDragging] = useState(false);
  const drag = useRef<{ x: number; y: number; tilt: number; spin: number } | null>(null);
  const [addressIndex, setAddressIndex] = useState(0);
  const [locate, setLocate] = useState<Locate>({ state: "idle" });
  const [copied, setCopied] = useState(false);
  const status = useStudioStatus();
  const openDays = useMemo(() => parseDays(contact.businessHours.days), [contact.businessHours.days]);

  const addresses = contact.addresses.length ? contact.addresses : [contact.address];
  const address: SiteAddress = addresses[addressIndex] ?? addresses[0];
  const { lat, lng } = address;
  const trip = locate.state === "done" ? locate.trip : null;
  const mapQuery = lat !== undefined && lng !== undefined ? `${lat},${lng}` : [address.full, address.country].filter(Boolean).join(", ");
  const fullAddress = [address.street, [address.city, address.state, address.pincode].filter(Boolean).join(", "), address.country].filter(Boolean).join(", ");
  const studioName = addresses.length > 1 ? address.label : "Mecatronix Studio";

  const findMe = () => {
    if (lat === undefined || lng === undefined || !navigator.geolocation) return setLocate({ state: "unavailable" });
    setLocate({ state: "locating" });
    navigator.geolocation.getCurrentPosition(
      (pos) => setLocate({ state: "done", trip: estimateTrip(haversineKm(pos.coords.latitude, pos.coords.longitude, lat, lng)) }),
      (error) => setLocate({ state: error.code === error.PERMISSION_DENIED ? "denied" : "unavailable" }),
      { enableHighAccuracy: false, timeout: 10_000, maximumAge: 300_000 },
    );
  };

  const copyAddress = async () => {
    try {
      await navigator.clipboard.writeText(fullAddress);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard blocked: the address is on screen to select
    }
  };

  const chooseAddress = (index: number) => {
    setAddressIndex(index);
    setLocate({ state: "idle" });
  };

  /* Drag the 3D map: sideways spins it, up and down tilts it */
  const startDrag = (event: PointerEvent<HTMLDivElement>) => {
    if (view !== "3d" || (event.target as HTMLElement).closest("a, button, select")) return;
    drag.current = { x: event.clientX, y: event.clientY, tilt: camera.tilt, spin: camera.spin };
    event.currentTarget.setPointerCapture(event.pointerId);
    setDragging(true);
  };
  const moveDrag = (event: PointerEvent<HTMLDivElement>) => {
    const start = drag.current;
    if (!start) return;
    setCamera((c) => ({ ...c, spin: start.spin + (event.clientX - start.x) * 0.35, tilt: Math.min(68, Math.max(0, start.tilt - (event.clientY - start.y) * 0.25)) }));
  };
  const endDrag = () => {
    drag.current = null;
    setDragging(false);
  };
  const zoomBy = (step: number) => setCamera((c) => ({ ...c, zoom: Math.min(1.5, Math.max(0.7, +(c.zoom + step).toFixed(2))) }));
  const flat = camera.tilt < 10;

  const tripNote =
    locate.state === "done"
      ? "≈ Estimated by road. Google Maps has the live route."
      : locate.state === "denied"
        ? "Location is blocked in your browser. Use Get directions instead."
        : locate.state === "unavailable"
          ? "Couldn't find your location. Use Get directions instead."
          : "Your location stays on your device.";

  return (
    <section id="find-us" className={styles.section} aria-labelledby="location-title">
      <header className={styles.header}>
        <div>
          <p className={styles.eyebrow}><span aria-hidden="true" /> FIND US</p>
          <h2 id="location-title">Navigate <span>to our studio.</span></h2>
        </div>
        <p className={styles.intro}>A place for good conversations and your next big idea. Drop by during studio hours, or call ahead and we&apos;ll have the coffee ready.</p>
      </header>

      <div className={styles.stage}>
        {/* ---------- Map screen ---------- */}
        <div
          id="studio-map-display"
          className={styles.screen}
          data-view={view}
          data-dragging={dragging || undefined}
          onPointerDown={startDrag}
          onPointerMove={moveDrag}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
        >
          {view === "3d" ? (
            <div className={styles.scene} role="img" aria-label={`Illustrated 3D map of the way to the Mecatronix studio in ${address.city}. Drag to rotate. Open Google Maps for live directions.`}>
              <City3D camera={camera} trip={trip} />
            </div>
          ) : (
            <iframe title={"Mecatronix studio map — " + address.city} src={"https://www.google.com/maps?q=" + encodeURIComponent(mapQuery) + "&z=16&output=embed"} referrerPolicy="no-referrer-when-downgrade" loading="lazy" allowFullScreen />
          )}

          {/* Turn banner */}
          <div className={styles.turn}>
            <span className={styles.turnIcon}><Navigation2 size={22} fill="currentColor" aria-hidden="true" /></span>
            <div>
              <small>Navigating to</small>
              <strong>{studioName}</strong>
              <span>{address.street}</span>
            </div>
            <a href={address.directionsUrl} target="_blank" rel="noopener noreferrer">Go <ArrowUpRight size={15} aria-hidden="true" /></a>
          </div>

          {/* Map controls */}
          <div className={styles.controls}>
            <div className={styles.viewSwitch} role="group" aria-label="Map display">
              <button type="button" aria-pressed={view === "3d"} aria-controls="studio-map-display" onClick={() => setView("3d")}><Box size={14} aria-hidden="true" /> 3D</button>
              <button type="button" aria-pressed={view === "map"} aria-controls="studio-map-display" onClick={() => setView("map")}><MapIcon size={14} aria-hidden="true" /> Map</button>
            </div>
            {view === "3d" && (
              <div className={styles.tools}>
                <button type="button" onClick={() => setCamera(DEFAULT_CAMERA)} aria-label="Reset the map view" title="Reset view">
                  <Compass size={17} aria-hidden="true" style={{ rotate: `${camera.spin - 45}deg` }} />
                </button>
                <button type="button" onClick={() => setCamera((c) => ({ ...c, spin: c.spin + 45 }))} aria-label="Rotate the map" title="Rotate"><RotateCw size={16} aria-hidden="true" /></button>
                <button type="button" onClick={() => setCamera((c) => ({ ...c, tilt: flat ? DEFAULT_CAMERA.tilt : 0 }))} aria-pressed={!flat} title="Tilt" className={styles.tiltBtn}>{flat ? "2D" : "3D"}</button>
                <button type="button" onClick={() => zoomBy(0.15)} aria-label="Zoom in" title="Zoom in"><Plus size={16} aria-hidden="true" /></button>
                <button type="button" onClick={() => zoomBy(-0.15)} aria-label="Zoom out" title="Zoom out"><Minus size={16} aria-hidden="true" /></button>
              </div>
            )}
          </div>

          {/* Arrival bar */}
          <div className={styles.eta} aria-live="polite">
            <dl>
              <div><dt>Arrival</dt><dd data-empty={!trip || undefined}>{trip ? trip.arrival : "--:--"}</dd></div>
              <div><dt>Time</dt><dd data-empty={!trip || undefined}>{trip ? <>{formatMinutes(trip.minutes)}<small> min</small></> : "—"}</dd></div>
              <div><dt>Distance</dt><dd data-empty={!trip || undefined}>{trip ? <>{formatKm(trip.km)}<small> km</small></> : "—"}</dd></div>
            </dl>
            <div className={styles.etaAction}>
              {locate.state === "done" ? (
                <a className={styles.primary} href={address.directionsUrl} target="_blank" rel="noopener noreferrer"><Navigation size={15} aria-hidden="true" /> Start route</a>
              ) : (
                <button type="button" className={styles.locate} onClick={findMe} disabled={locate.state === "locating" || lat === undefined}>
                  {locate.state === "locating" ? <LoaderCircle size={15} className={styles.spin} aria-hidden="true" /> : <Crosshair size={15} aria-hidden="true" />}
                  {locate.state === "locating" ? "Locating…" : "Use my location"}
                </button>
              )}
              <small>{tripNote}</small>
            </div>
          </div>
        </div>

        {/* ---------- Studio panel ---------- */}
        <aside className={styles.panel} aria-label="Studio address and directions">
          <div className={styles.panelHead}>
            <span className={styles.panelIcon}><Building2 size={20} aria-hidden="true" /></span>
            <div>
              <h3>{studioName}</h3>
              <p>{[address.city, address.state].filter(Boolean).join(", ")}</p>
            </div>
          </div>
          <span className={styles.statusChip} data-open={status?.open || undefined}>
            <i aria-hidden="true" />
            {status ? (status.open ? <>Open now <small>· {status.note.replace("Open until", "until")}</small></> : <>Closed <small>· {status.note}</small></>) : address.city}
          </span>

          {addresses.length > 1 && (
            <div className={styles.picker}>
              <label htmlFor="studio-address">Choose a studio</label>
              <div>
                <select id="studio-address" value={addressIndex} onChange={(event) => chooseAddress(Number(event.target.value))}>
                  {addresses.map((item, index) => <option value={index} key={item.label + index}>{item.label}</option>)}
                </select>
                <ChevronDown size={16} aria-hidden="true" />
              </div>
            </div>
          )}

          <div className={styles.block}>
            <p className={styles.blockLabel}><MapPin size={14} aria-hidden="true" /> Address</p>
            <address className={styles.address}>
              {address.street}
              <br />
              {[address.city, address.state, address.pincode].filter(Boolean).join(", ")}
              {address.country !== "India" && <><br />{address.country}</>}
            </address>
            <button type="button" className={styles.copy} onClick={copyAddress}>
              {copied ? <Check size={13} aria-hidden="true" /> : <Copy size={13} aria-hidden="true" />}
              {copied ? "Copied" : "Copy address"}
            </button>
          </div>

          <div className={styles.block}>
            <p className={styles.blockLabel}><Clock3 size={14} aria-hidden="true" /> Studio hours</p>
            <ol className={styles.week} aria-label={`Open ${contact.hours}`}>
              {WEEK.map((d) => (
                <li key={d.name} title={d.name} data-open={openDays.has(d.i) || undefined} data-today={status?.day === d.i || undefined}><span aria-hidden="true">{d.short}</span></li>
              ))}
            </ol>
            <p className={styles.hours}><strong>{contact.businessHours.start} – {contact.businessHours.end}</strong> IST · {contact.businessHours.days.replace("-", " – ")}</p>
          </div>

          <div className={styles.block}>
            <p className={styles.blockLabel}><Phone size={14} aria-hidden="true" /> Reach us</p>
            <ul className={styles.reach}>
              {contact.phones.map((phone) => (
                <li key={phone.tel}><a href={"tel:" + phone.tel}><Phone size={13} aria-hidden="true" />{phone.display}{contact.phones.length > 1 && <small>{phone.label}</small>}</a></li>
              ))}
              {contact.emails.map((email) => (
                <li key={email.email}><a href={"mailto:" + email.email}><Mail size={13} aria-hidden="true" />{email.email}</a></li>
              ))}
            </ul>
          </div>

          <div className={styles.actions}>
            <a className={styles.primary} href={address.directionsUrl} target="_blank" rel="noopener noreferrer"><Navigation size={16} aria-hidden="true" /> Get directions</a>
            <a className={styles.secondary} href={address.mapsUrl} target="_blank" rel="noopener noreferrer">Google Maps <ArrowUpRight size={14} aria-hidden="true" /></a>
          </div>
        </aside>
      </div>

      <footer className={styles.footer}><span>BASED IN {address.city.toUpperCase()} · BUILDING EVERYWHERE</span><p>Come with an idea. Leave with a direction.</p></footer>
    </section>
  );
}

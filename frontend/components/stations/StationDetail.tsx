"use client";

import { ROUTE_NAME } from "@/lib/constants";
import type { FerryView } from "@/lib/ferryView";
import type { Station } from "@/lib/types";
import { MapsButton } from "./MapsButton";

/**
 * The panel that shows the selected station.
 *
 * Every value comes from the live read-only API. Content the station staff has
 * not published yet is shown as unavailable rather than being invented.
 *
 * Everything a passenger would ask about a station is on this one panel: when
 * it is open, where it is, when the boats come, how to board, and how to reach
 * the people who work there.
 */
export function StationDetail({
  station,
  ferryViews,
  routePosition,
  stationCount,
}: {
  station: Station;
  ferryViews: FerryView[];
  /** Index of this station on the route, used for "Stop 1 of 8". */
  routePosition: number;
  /** How many stops the route has right now. */
  stationCount: number;
}) {
  const mapsUrl =
    station.mapsUrl ??
    `https://www.google.com/maps/search/?api=1&query=${station.lat},${station.lon}`;

  const nextFerry = ferryViews
    .filter((view) => view.toStation?.id === station.id && view.etaMinutes !== null)
    .sort((a, b) => (a.etaMinutes ?? 0) - (b.etaMinutes ?? 0))[0];

  const nextFerryText = nextFerry
    ? `${nextFerry.ferry.name} in ${nextFerry.etaText}`
    : "No arrival estimate available";

  return (
    <div className="grid gap-7 lg:grid-cols-[1.25fr_1fr]">
      <div className="min-w-0">
        <h2 className="text-[24px] font-bold tracking-tight text-ink-strong">
          {station.name}
        </h2>
        <p className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] text-ink-muted">
          <span
            className={`inline-flex items-center gap-1.5 font-medium ${
              station.isOpen ? "text-emerald-700" : "text-slate-600"
            }`}
          >
            <span
              aria-hidden="true"
              className={`h-1.5 w-1.5 rounded-full ${
                station.isOpen ? "bg-emerald-500" : "bg-slate-400"
              }`}
            />
            {station.isOpen ? "Open" : "Closed"}
          </span>
          <span aria-hidden="true">·</span>
          <span>{ROUTE_NAME}</span>
        </p>
        <p className="mt-0.5 text-[13px] text-ink-faint">
          {ROUTE_NAME}, Stop {routePosition} of {stationCount}
        </p>

        {station.notice ? (
          <p className="mt-3 rounded-lg border border-amber-300 bg-amber-50 px-3.5 py-2.5 text-[13px] text-amber-900">
            {station.notice}
          </p>
        ) : null}

        <dl className="mt-5 grid gap-5 sm:grid-cols-2">
          <div>
            <dt className="text-[12px] uppercase tracking-wide text-ink-faint">
              Operating hours
            </dt>
            <dd className="mt-1 text-[14px] font-medium text-ink">
              {station.operatingHours ?? "Not published"}
            </dd>
          </div>
          <div>
            <dt className="text-[12px] uppercase tracking-wide text-ink-faint">
              Next ferry
            </dt>
            <dd className="mt-1 text-[14px] font-medium text-ink">{nextFerryText}</dd>
          </div>
        </dl>

        <div className="mt-5 rounded-xl border border-brand-200 bg-brand-50 p-4">
          <p className="text-[13px] font-semibold text-ink">Boarding information</p>
          <p className="mt-1 text-[13px] leading-relaxed text-ink-muted">
            {station.boardingInfo ?? "Boarding information is not published."}
          </p>
        </div>
      </div>

      <div className="min-w-0">
        <MapsButton url={mapsUrl} verified={Boolean(station.mapsUrl)} />
      </div>
    </div>
  );
}

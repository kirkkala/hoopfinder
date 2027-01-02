"use client";

import { useLayoutEffect, useState } from "react";
import { AppFooter } from "@/components/brand/AppFooter";
import { AppHeader } from "@/components/brand/AppHeader";
import { AppLink } from "@/components/brand/AppLink";
import { useCopy } from "@/components/brand/LocaleProvider";
import { ViewJumps } from "@/components/brand/ViewJump";
import { SearchBox, SortSelect } from "@/components/court/CitySelect";
import { CourtIndexCard } from "@/components/court/CourtIndexView";
import type { FetchedAtBySource } from "@/lib/catalog";
import { COURT_INDEX_PATH } from "@/lib/constants";
import {
  CITY_COURT_SEARCH_MIN,
  COURT_SORTS,
  type CourtIndexEntry,
  type CourtSort,
  cityAreas,
  courtMatchesQuery,
  sortCityCourts,
} from "@/lib/court-index";
import { readOrigin, useLocationStatus } from "@/lib/origin";

export function CityCourtsView({
  cityName,
  cityLocative,
  courts,
  lit,
  closed,
  fetchedAtBySource,
}: {
  cityName: string | null;
  /** Finnish "where" form of the city, such as "Helsingissä". */
  cityLocative: string | null;
  courts: CourtIndexEntry[];
  lit: number;
  closed: number;
  fetchedAtBySource: FetchedAtBySource;
}) {
  const copy = useCopy();
  const place = cityName ?? copy.cityUnknown;
  const cityPlace = { name: cityName, locative: cityLocative };
  // The heading carries the total. Without it, the total is the lead under the heading.
  const countHeading = copy.cityCourtsCountHeading(courts.length, cityPlace);
  const heading = countHeading ?? copy.cityCourtsHeading(place);
  const areas = cityAreas(courts);
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<CourtSort>("a-z");
  const { origin, status: locationStatus, request } = useLocationStatus({ auto: true });

  // A location already known when the page opens puts the nearest courts first.
  // One that arrives later only adds the distances, so the list does not jump while it is read.
  useLayoutEffect(() => {
    if (readOrigin()) setSort("nearest");
  }, []);

  const showSearch = courts.length > CITY_COURT_SEARCH_MIN;
  const sorted = sortCityCourts(courts, sort, origin);
  const visible = showSearch ? sorted.filter((court) => courtMatchesQuery(court, query)) : sorted;
  // "Nearest first" needs a location. Until there is one, the list stays from A to Ö.
  const locationNote =
    sort !== "nearest" || origin
      ? null
      : locationStatus === "denied"
        ? copy.locationBlockedHelp
        : locationStatus === "pending"
          ? copy.nearMe.pending
          : copy.locateToSeeDistance;

  function changeSort(next: CourtSort) {
    setSort(next);
    // Choosing the order is the visitor's request for the location.
    if (next === "nearest" && !origin) request();
  }

  return (
    <div className="flex min-h-dvh flex-col bg-asphalt">
      <AppHeader fetchedAtBySource={fetchedAtBySource} />
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-6 sm:px-6">
        <ViewJumps also="to-map" />
        <nav aria-label={copy.breadcrumb} className="mt-4 text-sm text-ink-muted">
          <AppLink
            href={COURT_INDEX_PATH}
            prefetch={false}
            trailingPending={false}
            className="font-medium text-gold hover:text-white"
          >
            {copy.allCourts}
          </AppLink>
        </nav>
        <h1 className="mt-3 font-display text-4xl tracking-wide text-white">{heading}</h1>
        {countHeading ? null : (
          <p className="mt-3 text-lg leading-7 text-ink sm:text-xl sm:leading-8">
            {copy.cityCourtsTotal(courts.length, cityPlace)}
          </p>
        )}
        <p className="mt-2 text-sm leading-6 text-ink-muted">
          {copy.cityCourtsDetails(lit, closed)}
        </p>
        {areas.length > 0 ? (
          <p className="sr-only" aria-hidden="true">
            {copy.cityAreasLine(areas)}
          </p>
        ) : null}
        <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3">
          <SortSelect value={sort} options={COURT_SORTS} onChange={changeSort} />
          {showSearch ? (
            <div className="min-w-0 flex-1">
              <SearchBox
                id="city-court-search"
                label={copy.cityCourtSearch}
                placeholder={copy.cityCourtSearch}
                query={query}
                onQueryChange={setQuery}
              />
            </div>
          ) : null}
        </div>
        {locationNote ? (
          <p role="status" className="mt-2 text-sm text-ink-muted">
            {locationNote}
          </p>
        ) : null}
        {visible.length > 0 ? (
          <ul className="mt-4 space-y-2">
            {visible.map((court) => (
              <CourtIndexCard key={court.href} court={court} />
            ))}
          </ul>
        ) : (
          <p className="mt-4 text-sm text-ink-muted">{copy.citySearchEmpty}</p>
        )}
      </main>
      <AppFooter />
    </div>
  );
}

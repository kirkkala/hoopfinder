"use client";

import { X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useLayoutEffect } from "react";
import { AppFooter } from "@/components/brand/AppFooter";
import { AppHeader } from "@/components/brand/AppHeader";
import { useFeedback } from "@/components/brand/FeedbackDialog";
import { useCopy } from "@/components/brand/LocaleProvider";
import { useDatabaseUnavailable } from "@/components/brand/SiteBanner";
import { ViewJump } from "@/components/brand/ViewJump";
import type { FetchedAtBySource } from "@/lib/catalog";
import { COURT_INDEX_PATH, INFO_PARAM, MAP_PATH } from "@/lib/constants";
import { courtSource, KOLKKI_ENABLED, KOLKKI_FUNDRAISER_URL } from "@/lib/sources";
import { markVisited } from "@/lib/visit";

export function HomeView({
  fetchedAtBySource,
  courtCount,
}: {
  fetchedAtBySource: FetchedAtBySource;
  courtCount: number;
}) {
  const copy = useCopy();
  const router = useRouter();

  useLayoutEffect(() => {
    markVisited();
    // A refresh of this visit stays here. The next request to `/` opens the map.
    const url = new URL(window.location.href);
    if (url.searchParams.has(INFO_PARAM)) return;
    router.replace(`${url.pathname}?${INFO_PARAM}${url.hash}`);
  }, [router]);

  return (
    <div className="flex min-h-dvh flex-col bg-asphalt">
      <AppHeader fetchedAtBySource={fetchedAtBySource} />
      <main className="mx-auto w-full max-w-xl flex-1 px-4 py-8 sm:px-6">
        <h1 className="font-display text-4xl tracking-wide text-white">{copy.introTitle}</h1>
        <p className="mt-3 text-lg leading-7 text-ink sm:text-xl sm:leading-8">
          {courtCount > 1 ? (
            <>
              {copy.servicePitchCountLead}{" "}
              <strong className="font-semibold text-gold">{courtCount}</strong>{" "}
              {copy.servicePitchCountTail}
            </>
          ) : (
            copy.servicePitch
          )}
        </p>
        <div className="mt-5 grid grid-cols-2 gap-2 sm:flex sm:w-fit sm:flex-nowrap">
          <ViewJump href={MAP_PATH} direction="to-map" size="lg">
            {copy.seeCourtsOnMap}
          </ViewJump>
          <ViewJump href={COURT_INDEX_PATH} direction="to-list" size="lg">
            {copy.seeCourtsAsList}
          </ViewJump>
        </div>
        <h2 className="mt-8 font-display text-2xl tracking-wide text-white">
          {copy.introCreatedByTitle}
        </h2>
        <p className="mt-2 text-base leading-6 text-ink/85">
          <a
            href="https://kirkkala.com"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-gold"
          >
            Timo Kirkkala
          </a>{" "}
          {copy.introCreatedBy1}
        </p>
        <p className="mt-2 text-base leading-6 text-ink/85">{copy.introMotivation}</p>
        <p className="mt-2 text-base leading-6 text-ink/85">
          {copy.introFutureLead} <FeedbackLink>{copy.introFutureFeedback}</FeedbackLink>{" "}
          {copy.introFutureTail}
        </p>
        {KOLKKI_ENABLED ? (
          <>
            {/* A name, the same in both languages. */}
            <h2 className="mt-8 font-display text-2xl tracking-wide text-white">
              Hoop Finder <X className="mx-0.5 inline size-5 align-[-1px] text-gold" aria-hidden />
              <span className="sr-only">x</span>{" "}
              <a
                href={courtSource("kolkki")?.href}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-gold"
              >
                @kolkkijokakoriin
              </a>
            </h2>
            <p className="mt-2 text-base leading-6 text-ink/85">{copy.kolkkiThanksBody}</p>
            <p className="mt-2 text-base leading-6 text-ink/85">
              {copy.kolkkiFollow}{" "}
              <a
                href={courtSource("kolkki")?.href}
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-gold"
              >
                @kolkkijokakoriin
              </a>
            </p>
            <p className="mt-2 text-base leading-6 text-ink/85">
              {copy.kolkkiDonate}{" "}
              <a
                href={KOLKKI_FUNDRAISER_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-gold"
              >
                {copy.kolkkiDonateLink}
              </a>
              .
            </p>
          </>
        ) : null}
      </main>
      <AppFooter />
    </div>
  );
}

/** Opens the feedback form. Plain text when the form cannot be used. */
function FeedbackLink({ children }: { children: string }) {
  const databaseUnavailable = useDatabaseUnavailable();
  const feedback = useFeedback();
  if (databaseUnavailable || !feedback) return children;

  return (
    <button
      type="button"
      onClick={feedback.openFeedback}
      aria-haspopup="dialog"
      className="rounded underline outline-none hover:text-gold focus-visible:ring-2 focus-visible:ring-gold/60"
    >
      {children}
    </button>
  );
}

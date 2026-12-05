import { fireEvent, render, screen, within } from "@testing-library/react";
import { beforeAll, beforeEach, expect, test, vi } from "vitest";
import { FeedbackProvider } from "@/components/brand/FeedbackDialog";
import { LocaleProvider } from "@/components/brand/LocaleProvider";
import { getCopy } from "@/lib/copy";
import { clearVisited } from "@/lib/visit";
import { HomeView } from "./HomeView";

const replace = vi.hoisted(() => vi.fn());

vi.mock("next/navigation", () => ({
  usePathname: () => "/",
  useRouter: () => ({ push: vi.fn(), replace }),
}));

vi.mock("next-auth/react", () => ({
  useSession: () => ({ data: null, status: "unauthenticated" }),
  signOut: vi.fn(),
}));

beforeAll(() => {
  HTMLDialogElement.prototype.showModal = function showModal() {
    this.setAttribute("open", "");
  };
  HTMLDialogElement.prototype.close = function close() {
    this.removeAttribute("open");
  };
  if (!("ResizeObserver" in globalThis)) {
    class ResizeObserver {
      observe() {}
      unobserve() {}
      disconnect() {}
    }
    vi.stubGlobal("ResizeObserver", ResizeObserver);
  }
});

const copy = getCopy();

beforeEach(() => {
  replace.mockClear();
  clearVisited();
});

test("the homepage explains the service, then offers the map and the list", () => {
  render(
    <LocaleProvider>
      <FeedbackProvider>
        <HomeView fetchedAtBySource={{}} />
      </FeedbackProvider>
    </LocaleProvider>,
  );

  const main = screen.getByRole("main");
  const pitch = within(main).getByRole("heading", { name: copy.introTitle });
  const mapLink = within(main).getByRole("link", { name: copy.seeCourtsOnMap });
  const listLink = within(main).getByRole("link", { name: copy.seeCourtsAsList });
  expect(pitch.compareDocumentPosition(mapLink) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  expect(mapLink).toHaveAttribute("href", "/kartta");
  expect(listLink).toHaveAttribute("href", "/koripallokentat");
  expect(mapLink.parentElement).toHaveClass("grid-cols-2", "sm:flex-nowrap");
  expect(mapLink).toHaveClass("w-full", "bg-gold", "min-[26rem]:text-base");
  expect(listLink).toHaveClass("w-full", "bg-gold", "min-[26rem]:text-base");
  expect(screen.getByText(copy.servicePitch)).toBeInTheDocument();
  expect(within(main).queryByRole("button", { name: copy.giveFeedback })).not.toBeInTheDocument();
  const feedback = within(main).getByRole("button", { name: copy.introFutureFeedback });
  expect(feedback.closest("p")).toHaveTextContent(
    `${copy.introFutureLead} ${copy.introFutureFeedback} ${copy.introFutureTail}`,
  );
  fireEvent.click(feedback);
  expect(screen.getByRole("heading", { name: copy.giveFeedback })).toBeInTheDocument();
  const thanks = within(main).getByRole("heading", { name: "Hoop Finder x @kolkkijokakoriin" });
  expect(feedback.compareDocumentPosition(thanks) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  expect(within(main).queryByRole("link", { name: /github/i })).not.toBeInTheDocument();
  expect(within(main).getByText(copy.kolkkiThanksBody)).toBeInTheDocument();
  // The heading and the follow line both link to the Instagram profile.
  const instagram = within(main).getAllByRole("link", { name: "@kolkkijokakoriin" });
  expect(instagram).toHaveLength(2);
  for (const link of instagram) {
    expect(link).toHaveAttribute("href", "https://www.instagram.com/kolkkijokakoriin");
  }
  expect(within(main).getByText(copy.kolkkiFollow, { exact: false })).toBeInTheDocument();
  expect(within(main).getByRole("link", { name: copy.kolkkiDonateLink })).toHaveAttribute(
    "href",
    "https://www.unicefkerays.fi/fundraisers/tomi-waltari",
  );
  expect(screen.queryByRole("button", { name: copy.nearMe.idle })).not.toBeInTheDocument();
  expect(document.cookie).toContain("hoopfinder-visited=1");
  expect(replace).toHaveBeenCalledWith("/?info");
  expect(screen.queryByRole("link", { name: copy.homepage })).not.toBeInTheDocument();

  fireEvent.click(screen.getByRole("button", { name: copy.menu }));
  const menuLinks = within(screen.getByRole("navigation", { name: copy.menu })).getAllByRole(
    "link",
  );
  expect(menuLinks[0]).toHaveAccessibleName(copy.homepage);
  expect(menuLinks[0]).toHaveAttribute("href", "/?info");
});

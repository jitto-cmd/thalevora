import type { Metadata } from "next";
import { ArrowLink } from "@/components/ArrowLink";

export const metadata: Metadata = {
  title: "Page not found",
  description:
    "This THALÉVORA address does not exist. Browse the selected works, the artwork stories or return to the homepage.",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <div className="not-found">
      <p className="not-found__code">Error 404</p>
      <h1 className="not-found__title">This page has left the gallery.</h1>
      <p className="not-found__text">
        The address you followed does not exist — or the work it described has moved. The
        catalogue and the stories are still exactly where you left them.
      </p>
      <div className="not-found__actions">
        <ArrowLink href="/works/">Browse the works</ArrowLink>
        <ArrowLink href="/" variant="plain">
          Return home
        </ArrowLink>
      </div>
    </div>
  );
}

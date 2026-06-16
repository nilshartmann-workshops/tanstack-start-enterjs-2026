import { createFileRoute } from "@tanstack/react-router";
import { renderServerComponent } from "@tanstack/react-start/rsc";

import HeroSection from "#/components/HeroSection.tsx";
import { createServerFn } from "@tanstack/react-start";

export const Route = createFileRoute("/")({
  component: LandingPage,
  loader() {
    return getLandingPageServerFn();
  },
});

const getLandingPageServerFn = createServerFn().handler((async) => {
  return renderServerComponent(
    <div>
      <HeroSection />
    </div>,
  );
});

function LandingPage() {
  return Route.useLoaderData();
}

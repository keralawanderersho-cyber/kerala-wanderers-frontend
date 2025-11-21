// app/onboarding/page.tsx  (SERVER COMPONENT)

import OnboardingClient from "./components/OnboardingClient";

export default function OnboardingPage() {
  const slides = [
    {
      img: "/onboarding-1.jpg",
      title: "Train Smarter, Play Better",
      subtitle: "Track progress and get coach feedback.",
    },
    {
      img: "/onboarding-2.jpg",
      title: "Play, Perform, Get Evaluated",
      subtitle: "Join events and get evaluated fast.",
    },
    {
      img: "/onboarding-3.jpg",
      title: "Connect Coaches, Clubs & Players",
      subtitle: "Manage sessions and share reports easily.",
    },
  ];

  return <OnboardingClient slides={slides} />;
}

"use client";
import { useState } from "react";
import Image from "next/image";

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

export default function Onboarding() {
  const [index, setIndex] = useState(0);

  const handleNext = () => {
    if (index < slides.length - 1) {
      setIndex(index + 1);
    } else {
      // Final slide reached, navigate to signup/next page
      console.log("Onboarding complete! Navigating to /signup");
    }
  };

  return (
    <>
      <Image
        src={slides[index].img}
        alt={`Onboarding slide ${index + 1}`}
        fill
        priority={true}
        className="object-cover"
      />
      <div className="absolute inset-0 bg-linear-to-t from-background via-background/50 to-background/10" />

      <div className="relative z-10 flex flex-col px-6 text-text-primary h-full justify-end">
        <div className="mb-8">
          {" "}
          <h1 className="text-[36px] leading-11 font-bold text-left">
            {slides[index].title}
          </h1>
          <p className="mt-3 text-left opacity-80">{slides[index].subtitle}</p>
        </div>

        <div className="flex justify-between items-center pb-8 pt-4">
          {" "}
          <div className="flex gap-2">
            {slides.map((_, i) => (
              <div
                key={i}
                className={`h-2 rounded-full transition-all ${
                  i === index
                    ? "w-6 bg-brand" 
                    : "w-2 bg-white/50" 
                }`}
              />
            ))}
          </div>
          <button
            onClick={handleNext}
            className="text-brand hover:text-brand-hover hover:cursor-pointer font-semibold py-2 px-3 rounded-md transition duration-150"
          >
            Get Started
          </button>
        </div>
      </div>
    </>
  );
}

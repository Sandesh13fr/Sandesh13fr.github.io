import { constructMetadata } from "@/lib/site-config";
import Vibing from "../../components/vibe/Vibing";

export const metadata = constructMetadata({
  title: "What I'm Doing | Sandesh Dawkhar",
  description:
    "Take a break, play a track, or send a song recommendation on Sandesh Dawkhar's portfolio.",
  pathname: "/what",
});

export default function WhatPage() {
  return (
    <>
      <h1 className="sr-only">What I&apos;m Doing</h1>
      <Vibing />
    </>
  );
}

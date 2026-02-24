import { constructMetadata } from "@/lib/site-config";
import Vibing from "../../components/vibe/Vibing";

export const metadata = constructMetadata({
  title: "What Im Doing | Sandesh Dawkhar",
  description:
    "What Sandesh is building, learning, and exploring—projects, experiments, and updates.",
  pathname: "/what",
});

export default function WhatPage() {
  return (
    <>
      <h1 className="sr-only">What Im Doing</h1>
      <Vibing />
    </>
  );
}

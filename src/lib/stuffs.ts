import { GiMagicLamp, GiKite, GiBirdClaw } from "react-icons/gi";

export interface MediaLink {
  title: string;
  url: string;
  description: string;
  cover: string;
}

export const SPOTIFY_PLAYLIST = {
  name: "Notion",
  url: "https://music.youtube.com/watch?v=3vEiqil5d3Q&si=-mEKAFeveHuP0rkp",
  cover: "/images/Notion.png",
};

export const YOUTUBE_PLAYLISTS: MediaLink[] = [
  {
    title: "TH3 C4LC1F13D",
    url: "https://youtube.com/playlist?list=PLZPDCfb4dKf7_OArmdhHyWDPXHsnoVbB0&si=vVLkq0Wq_2Ex1DeQ",
    description:
      "A playlist I put together for math-leaning tracks, instrumentals, and late-night focus sessions.",
    cover: "/images/thumbnail.png",
  },
  {
    title: "ScienceClic",
    url: "https://youtube.com/playlist?list=PLu7cY2CPiRjWOHDag_zK58Mdv3W2zFnUv&si=f-L_YKwjGSlV5X-z",
    description:
      "Visual explainers by ScienceClic on general relativity, quantum fields, and theoretical physics.",
    cover: "/images/thumbnail2.png",
  },
];

export const BOOKS = [
  { name: "The Alchemist", icon: GiMagicLamp },
  { name: "The Kite Runner", icon: GiKite },
  { name: "To Kill a Mockingbird", icon: GiBirdClaw },
];

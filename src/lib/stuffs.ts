import { SiCounterstrike, SiPubg , SiValorant } from "react-icons/si";
import { GiMagicLamp ,GiKite , GiBirdClaw  } from "react-icons/gi";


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
    description: "A playlist curated by me which is related to mathematcial music & stuff...",
    cover: "/images/thumbnail.png",
  },
  {
    title: "ScienceClic",
    url: "https://youtube.com/playlist?list=PLu7cY2CPiRjWOHDag_zK58Mdv3W2zFnUv&si=f-L_YKwjGSlV5X-z",
    description: "Stuff by ScienceClic on Space & stuff🛰️",
    cover: "/images/thumbnail2.png",
  },
];

export const BOOKS = [
  { name: "The Alchemist", icon: GiMagicLamp },
  { name: "The Kite Runner", icon: GiKite },

  { name: "To kill a mockingbird", icon: GiBirdClaw },
];
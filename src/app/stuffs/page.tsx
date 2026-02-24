import { getMalData, getTraktData } from "@/app/api/stuffs/api";
import { StuffsGrid } from "@/components/integrations/Stuffs";
import { constructMetadata } from "@/lib/site-config";

export const metadata = constructMetadata({
  title: "Stuffs Im Into | Sandesh Dawkhar",
  description:
    "Books, playlists, and links that influence how I build products\u2014curated notes, recommendations, and learning resources.",
  pathname: "/stuffs",
});

export default async function StuffsPage() {
  const [trakt, mal] = await Promise.all([getTraktData(), getMalData()]);

  return <StuffsGrid trakt={trakt} mal={mal} />;
}

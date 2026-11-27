import { getMalData, getTraktData } from "@/app/api/stuffs/api";
import { StuffsGrid } from "@/components/integrations/Stuffs";
import { constructMetadata } from "@/lib/site-config";

export const metadata = constructMetadata({
  title: "Stuffs I'm Into | Sandesh Dawkhar",
  description:
    "Books, playlists, anime, and watch history that I keep coming back to outside of engineering work.",
  pathname: "/stuffs",
});

export default async function StuffsPage() {
  const [trakt, mal] = await Promise.all([getTraktData(), getMalData()]);

  return <StuffsGrid trakt={trakt} mal={mal} />;
}

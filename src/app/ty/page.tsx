import { constructMetadata } from "@/lib/site-config";
import ThankYouContent from "../../components/ui/ThankYouContent";

export const metadata = constructMetadata({
  title: "Thank You | Sandesh Dawkhar",
  description: "Thanks for connecting with Sandesh Dawkhar.",
  pathname: "/ty",
});

export default function ThankYouPage() {
  return <ThankYouContent />;
}

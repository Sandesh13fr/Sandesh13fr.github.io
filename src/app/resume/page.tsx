import ResumeViewer from "@/components/ui/ResumeViewer";
import { constructMetadata } from "@/lib/site-config";

export const metadata = constructMetadata({
  title: "Resume",
  description: "Education, experience, projects, and technical profile.",
});

export default function ResumePage() {
  return <ResumeViewer />;
}

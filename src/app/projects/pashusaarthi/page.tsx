import { ProjectSeoDetailPage } from "@/components/sections/ProjectSeoDetailPage";
import { LONG_TAIL_PROJECTS } from "@/lib/project-seo-content";
import { constructMetadata } from "@/lib/site-config";

const project = LONG_TAIL_PROJECTS.pashusaarthi;

export const metadata = constructMetadata({
  title: project.metadataTitle,
  description: project.metadataDescription,
  pathname: project.canonicalPath,
  image: project.image,
  type: "article",
});

export default function PashuSaarthiProjectPage() {
  return <ProjectSeoDetailPage project={project} />;
}

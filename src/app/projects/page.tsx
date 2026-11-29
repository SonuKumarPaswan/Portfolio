import { PageHeading } from "@/components/shared/page-heading";
import { ProjectList } from "@/components/sections/project-list";
import { projects } from "@/data/projects";

export const metadata = {
  title: "Projects | Sonu Paswan",
};

export default function ProjectsPage() {
  return (
    <div className="container page-content">
      <PageHeading
        eyebrow="Selected work"
        title="Projects, experiments, and ideas."
        description="A collection of work I have built, contributed to, or learned from along the way."
      />
      <ProjectList projects={projects} />
    </div>
  );
}

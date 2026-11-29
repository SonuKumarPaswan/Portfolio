import { PageHeading } from "@/components/shared/page-heading";

export const metadata = {
  title: "Notes | Sonu Paswan",
};

export default function BlogPage() {
  return (
    <div className="container page-content">
      <PageHeading
        eyebrow="Writing and notes"
        title="Things I am thinking about."
        description="A space for lessons learned, useful discoveries, and ideas worth sharing."
      />
      <div className="empty-state">
        <h2>More notes coming soon</h2>
        <p>
          Add a blog platform or write individual posts when you are ready to
          publish.
        </p>
      </div>
    </div>
  );
}

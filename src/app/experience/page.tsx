import { PageHeading } from "@/components/shared/page-heading";
import { experience } from "@/data/experience";

export const metadata = {
  title: "Experience | Sonu Paswan",
};

export default function ExperiencePage() {
  return (
    <div className="container page-content">
      <PageHeading
        eyebrow="Where I have been"
        title="Experience that shaped how I work."
        description="Add your roles, contributions, and the lessons you have picked up along the way."
      />
      {experience.length === 0 ? (
        <div className="empty-state">
          <h2>Your experience belongs here</h2>
          <p>
            Add your roles in <code>src/data/experience.ts</code> to display
            them on this page.
          </p>
        </div>
      ) : (
        <ol className="timeline">
          {experience.map((item) => (
            <li className="timeline-item" key={`${item.company}-${item.role}`}>
              <p className="eyebrow">{item.period}</p>
              <h2>{item.role}</h2>
              <h3>{item.company}</h3>
              <p>{item.description}</p>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}

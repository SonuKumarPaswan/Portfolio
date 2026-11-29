import { PageHeading } from "@/components/shared/page-heading";
import { skillGroups } from "@/data/skills";

export const metadata = {
  title: "About | Sonu Paswan",
};

export default function AboutPage() {
  return (
    <div className="container page-content">
      <PageHeading
        eyebrow="A little about me"
        title="Curious by nature. Builder by choice."
        description="Use this page to share your story, what you care about, and the kind of problems you like solving."
      />
      <section className="prose-section">
        <h2>My approach</h2>
        <p>
          I believe good digital experiences should feel simple, work for
          everyone, and solve a real problem. I enjoy learning new tools,
          collaborating with people, and refining the details that make a
          product feel considered.
        </p>
        <p>
          Replace this introduction with your own background, interests, and
          goals. A few honest details will make this portfolio feel like you.
        </p>
      </section>
      <section className="prose-section">
        <h2>Tools I use</h2>
        {skillGroups.length === 0 ? (
          <p>
            Add your skills in <code>src/data/skills.ts</code> to list them
            here.
          </p>
        ) : (
          <div className="skill-groups">
            {skillGroups.map((group) => (
              <div className="skill-group" key={group.name}>
                <h3>{group.name}</h3>
                <ul className="tag-list">
                  {group.skills.map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

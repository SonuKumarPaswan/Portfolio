import { PageHeading } from "@/components/shared/page-heading";

export const metadata = {
  title: "Contact | Sonu Paswan",
};

export default function ContactPage() {
  return (
    <div className="container page-content">
      <PageHeading
        eyebrow="Say hello"
        title="Have something in mind?"
        description="I am always glad to hear about interesting ideas, collaborations, and opportunities."
      />
      <section className="contact-card">
        <h2>Let&apos;s start a conversation.</h2>
        <p>
          Add your preferred email address and social profile links here. The
          contact API route is ready for an email delivery provider when you
          choose one.
        </p>
      </section>
    </div>
  );
}

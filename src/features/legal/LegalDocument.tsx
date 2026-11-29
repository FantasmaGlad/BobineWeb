import "./legal.css";

export interface LegalSection {
  heading: string;
  body: string;
}

export interface LegalCopy {
  title: string;
  updated: string;
  sections: readonly LegalSection[];
}

export function LegalDocument({ copy }: { copy: LegalCopy }) {
  return (
    <div className="wrap page">
      <h1>{copy.title}</h1>
      <p className="muted">{copy.updated}</p>
      {copy.sections.map((section) => (
        <section key={section.heading} className="legal-section">
          <h2>{section.heading}</h2>
          <p>{section.body}</p>
        </section>
      ))}
    </div>
  );
}

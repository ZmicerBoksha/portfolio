interface SectionHeadProps {
  index: string;
  title: string;
}

export default function SectionHead({ index, title }: SectionHeadProps) {
  return (
    <div className="section-head">
      <span className="section-index" aria-hidden="true">
        {index}
      </span>
      <h2 className="section-title">{title}</h2>
    </div>
  );
}
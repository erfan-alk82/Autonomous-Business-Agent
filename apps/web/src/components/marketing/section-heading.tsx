type SectionHeadingProps = {
  id: string;
  eyebrow: string;
  title: string;
  description?: string;
};

export function SectionHeading({ id, eyebrow, title, description }: SectionHeadingProps) {
  return (
    <div className="reveal max-w-2xl">
      <p className="text-xs font-medium tracking-widest text-accent uppercase">{eyebrow}</p>
      <h2 id={id} className="mt-4 font-display text-4xl leading-[1.05] tracking-tight text-balance sm:text-5xl">
        {title}
      </h2>
      {description && <p className="mt-5 text-lg leading-relaxed text-pretty text-muted">{description}</p>}
    </div>
  );
}

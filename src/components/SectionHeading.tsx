export default function SectionHeading({
  eyebrow,
  title,
  page = false,
}: {
  eyebrow: string;
  title: string;
  page?: boolean;
}) {
  const Tag = page ? "h1" : "h2";
  return (
    <div className="heading">
      <p className="kicker">{eyebrow}</p>
      <Tag>
        {title}
        <span>.</span>
      </Tag>
    </div>
  );
}

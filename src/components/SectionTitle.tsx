export default function SectionTitle({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="mb-8 text-center">
      {eyebrow ? (
        <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-blue-700">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="text-3xl font-bold text-stone-900 sm:text-4xl">{title}</h2>
      {description ? (
        <p className="mx-auto mt-3 max-w-2xl text-stone-600">{description}</p>
      ) : null}
    </div>
  );
}

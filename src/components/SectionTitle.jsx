export default function SectionTitle({ title, align = "center" }) {
  const alignment = align === "left" ? "items-start text-left" : "items-center text-center";

  return (
    <div className={`flex flex-col ${alignment} mb-10`}>
      <h2 className="relative inline-block font-display text-2xl sm:text-3xl font-semibold text-cream px-1">
        <span className="absolute -left-1 top-0 bottom-0 w-2 border-l-2 border-t-2 border-b-2 border-gold/70 rounded-l-md" />
        {title}
        <span className="absolute -right-1 top-0 bottom-0 w-2 border-r-2 border-t-2 border-b-2 border-gold/70 rounded-r-md" />
      </h2>
    </div>
  );
}

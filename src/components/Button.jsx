export default function Button({
  children,
  variant = "outline",
  size = "md",
  className = "",
  as: Component = "button",
  ...props
}) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-full font-body font-medium transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold disabled:opacity-50 disabled:cursor-not-allowed";

  const variants = {
    outline:
      "border border-cream/40 text-cream hover:bg-cream/10 hover:border-cream/70 active:bg-cream/15",
    solid: "bg-cream text-forest-900 hover:bg-white active:bg-cream/90",
    icon:
      "border border-cream/40 text-cream hover:bg-cream/10 hover:border-cream/70 !p-2.5 !rounded-full",
  };

  const sizes = {
    sm: "px-4 py-1.5 text-sm",
    md: "px-5 py-2.5 text-sm",
    lg: "px-7 py-3 text-base",
  };

  return (
    <Component
      className={`${base} ${variants[variant]} ${
        variant === "icon" ? "" : sizes[size]
      } ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}

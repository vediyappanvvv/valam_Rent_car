export default function Button({
  children,
  variant = "primary",
  className = "",
  ...props
}) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-brand/50";

  const variants = {
    primary: "bg-brand text-white hover:bg-brand-dark",
    secondary: "bg-white text-brand hover:bg-sky",
    outline: "border border-white/70 bg-transparent text-white hover:bg-white/10",
    navy: "bg-navy text-white hover:bg-navy-light",
    ghost: "bg-transparent text-navy hover:bg-sky",
    dark: "bg-black text-white hover:bg-gray-900",
  };

  return (
    <button
      type="button"
      className={`${base} ${variants[variant] || variants.primary} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

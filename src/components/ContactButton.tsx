interface ContactButtonProps {
  href?: string;
  label?: string;
  className?: string;
}

export default function ContactButton({
  href = "#contact",
  label = "Contact Me",
  className = "",
}: ContactButtonProps) {
  return (
    <a
      href={href}
      className={`inline-block rounded-full bg-white px-8 py-3 sm:px-10 sm:py-3.5 md:px-12 md:py-4 text-xs sm:text-sm md:text-base font-medium uppercase tracking-widest text-[#0C0C0C] transition-transform duration-200 hover:scale-[1.03] ${className}`}
    >
      {label}
    </a>
  );
}

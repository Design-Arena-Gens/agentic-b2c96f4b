import { cn } from "@/lib/utils";

const baseClasses =
  "inline-flex items-center justify-center rounded-full font-heading font-semibold transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2";

const variants = {
  primary:
    "bg-electric text-white hover:bg-electric/90 hover:shadow-cta px-6 py-3 text-sm sm:text-base focus-visible:outline-electric",
  secondary:
    "bg-transparent border border-white/20 text-white hover:border-white/60 px-6 py-3 text-sm sm:text-base backdrop-blur focus-visible:outline-white",
  ghost:
    "bg-transparent text-electric hover:text-electric/80 hover:bg-electric/10 px-2 py-1 text-sm sm:text-base focus-visible:outline-electric"
};

export default function Button({ as: Tag = "button", variant = "primary", className, children, ...props }) {
  return (
    <Tag className={cn(baseClasses, variants[variant], className)} {...props}>
      {children}
    </Tag>
  );
}

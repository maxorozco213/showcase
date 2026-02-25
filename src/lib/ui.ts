type NullableClass = string | false | null | undefined;

export function cx(...classes: NullableClass[]) {
  return classes.filter(Boolean).join(" ");
}

export type ButtonVariant =
  | "default"
  | "destructive"
  | "outline"
  | "secondary"
  | "ghost";

export type ButtonSize = "default" | "sm" | "lg" | "icon";

const buttonBase =
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 hover-elevate active-elevate-2";

const buttonVariantClasses: Record<ButtonVariant, string> = {
  default: "bg-primary text-primary-foreground border border-primary-border",
  destructive:
    "bg-destructive text-destructive-foreground border border-destructive-border",
  outline: "border [border-color:var(--button-outline)] shadow-xs active:shadow-none",
  secondary: "border bg-secondary text-secondary-foreground border border-secondary-border",
  ghost: "border border-transparent",
};

const buttonSizeClasses: Record<ButtonSize, string> = {
  default: "min-h-9 px-4 py-2",
  sm: "min-h-8 rounded-md px-3 text-xs",
  lg: "min-h-10 rounded-md px-8",
  icon: "h-9 w-9",
};

export function buttonClasses({
  variant = "default",
  size = "default",
  className,
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
} = {}) {
  return cx(buttonBase, buttonVariantClasses[variant], buttonSizeClasses[size], className);
}

export type BadgeVariant = "default" | "secondary" | "destructive" | "outline";

const badgeBase =
  "whitespace-nowrap inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 hover-elevate";

const badgeVariantClasses: Record<BadgeVariant, string> = {
  default: "border-transparent bg-primary text-primary-foreground shadow-xs",
  secondary: "border-transparent bg-secondary text-secondary-foreground",
  destructive: "border-transparent bg-destructive text-destructive-foreground shadow-xs",
  outline: "border [border-color:var(--badge-outline)] shadow-xs",
};

export function badgeClasses({
  variant = "default",
  className,
}: {
  variant?: BadgeVariant;
  className?: string;
} = {}) {
  return cx(badgeBase, badgeVariantClasses[variant], className);
}

export function toTestIdSlug(value: string) {
  return value.toLowerCase().replace(/[\s.]+/g, "-");
}

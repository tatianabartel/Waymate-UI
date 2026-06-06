import type { ButtonHTMLAttributes, ReactNode } from "react";

type Variant =
    | "primary"
    | "secondary"
    | "outline"
    | "outlineSuccess"
    | "black"
    | "red"
    | "ghost"
    | "unstyled";

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
    children: ReactNode;
    variant?: Variant;
    fullWidth?: boolean;
    leftIcon?: ReactNode;
    rightIcon?: ReactNode;
};

const base =
    "inline-flex items-center justify-center gap-2 text-sm font-semibold cursor-pointer transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.97]";

const variants: Record<Variant, string> = {
    primary:
        "py-3 px-4 rounded-xl bg-(--color-primary) text-(--color-card) hover:bg-(--color-primary-hover)",
    secondary:
        "py-3 px-4 rounded-xl border border-(--color-border) bg-(--color-secondary) text-(--color-text-secondary) hover:bg-(--color-border)",
    red: "py-3 px-4 rounded-xl border border-(--color-red) bg-(--color-secondary) text-(--color-red) hover:bg-(--color-border)",
    black: "py-3 px-4 rounded-xl bg-(--color-button) text-white hover:bg-(--color-button-hover)",
    outline:
        "py-3 px-4 rounded-xl border border-(--color-border) bg-transparent text-(--color-text-secondary) hover:bg-(--color-border)",
    ghost: "py-3 px-4 rounded-xl bg-transparent text-(--color-text-secondary) hover:bg-(--color-border)",
    outlineSuccess:
        "py-2.5 px-5 rounded-full border-[1.5px] border-(--color-primary) bg-transparent text-(--color-primary) hover:bg-[color-mix(in_srgb,var(--color-primary)_8%,transparent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--color-primary)",
    unstyled: "",
};

export function Button({
    children,
    variant = "primary",
    fullWidth = false,
    leftIcon,
    rightIcon,
    className = "",
    type = "button",
    ...props
}: ButtonProps) {
    return (
        <button
            type={type}
            className={
                variant === "unstyled"
                    ? className
                    : `${base} ${variants[variant]} ${fullWidth ? "w-full" : ""} ${className}`.trim()
            }
            {...props}
        >
            {leftIcon && (
                <span className="inline-flex items-center shrink-0">
                    {leftIcon}
                </span>
            )}
            {children}
            {rightIcon && (
                <span className="inline-flex items-center shrink-0">
                    {rightIcon}
                </span>
            )}
        </button>
    );
}

import type { ReactNode } from "react";

export type IconButtonProps = {
    icon: ReactNode;
    ariaLabel: string;
    onClick?: () => void;
    variant?: "default" | "ghost" | "sun" | "moon";
    disabled?: boolean;
};

const variants: Record<"default" | "ghost" | "sun" | "moon", string> = {
    default:
        "bg-(--color-card) text-(--color-text-primary) shadow-[0_2px_6px_rgba(0,0,0,0.12)]",
    ghost: "bg-transparent text-(--color-text-primary)",
    sun: "bg-(--color-card) text-(--color-yellow) shadow-[0_4px_12px_rgba(0,0,0,0.25)]",
    moon: "bg-(--color-bg) text-(--color-text-primary) shadow-[0_4px_12px_rgba(0,0,0,0.15)]",
};

export function IconButton({
    icon,
    ariaLabel,
    onClick,
    variant = "default",
    disabled = false,
}: IconButtonProps) {
    return (
        <button
            type="button"
            aria-label={ariaLabel}
            className={`inline-flex items-center justify-center w-11 h-11 border-0 rounded-full cursor-pointer transition-all duration-200 hover:-translate-y-px disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:w-5 [&_svg]:h-5 ${variants[variant]}`}
            onClick={onClick}
            disabled={disabled}
        >
            {icon}
        </button>
    );
}

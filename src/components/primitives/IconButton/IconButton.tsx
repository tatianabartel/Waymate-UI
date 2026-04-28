import type { ReactNode } from "react";
import "./IconButton.css";

export type IconButtonProps = {
    icon: ReactNode;
    ariaLabel: string;
    onClick?: () => void;
    variant?: "default" | "ghost" | "sun" | "moon";
    disabled?: boolean;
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
            className={`icon-button icon-button--${variant}`}
            onClick={onClick}
            disabled={disabled}
        >
            {icon}
        </button>
    );
}

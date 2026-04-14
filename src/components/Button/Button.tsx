import type { ReactNode } from "react";
import "./Button.css";

export type ButtonProps = {
    children: ReactNode;
    variant?: "primary" | "secondary" | "ghost";
    fullWidth?: boolean;
    disabled?: boolean;
    onClick?: () => void;
};

export function Button({
    children,
    variant = "primary",
    fullWidth = false,
    disabled = false,
    onClick,
}: ButtonProps) {
    return (
        <button
            className={`button button--${variant} ${fullWidth ? "button--full" : ""}`}
            onClick={onClick}
            disabled={disabled}
        >
            {children}
        </button>
    );
}

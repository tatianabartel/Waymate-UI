import type { ButtonHTMLAttributes, ReactNode } from "react";
import "./Button.css";

type Variant =
    | "primary"
    | "secondary"
    | "outline"
    | "black"
    | "red"
    | "ghost"
    | "unstyled";

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
    children: ReactNode;
    variant?: Variant;
    fullWidth?: boolean;
};

export function Button({
    children,
    variant = "primary",
    fullWidth = false,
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
                    : `button button--${variant} ${fullWidth ? "button--full" : ""} ${className}`
            }
            {...props}
        >
            {children}
        </button>
    );
}

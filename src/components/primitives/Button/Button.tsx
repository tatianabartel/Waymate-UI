import type { ButtonHTMLAttributes, ReactNode } from "react";
import "./Button.css";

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
                    : `button button--${variant} ${fullWidth ? "button--full" : ""} ${className}`
            }
            {...props}
        >
            {leftIcon && <span className="button__icon">{leftIcon}</span>}
            {children}
            {rightIcon && <span className="button__icon">{rightIcon}</span>}
        </button>
    );
}

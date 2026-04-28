import type { ReactNode } from "react";
import "./TextLink.css";

export type TextLinkProps = {
    children: ReactNode;
    href?: string;
    onClick?: () => void;
    variant?: "primary" | "muted";
};

export function TextLink({
    children,
    href,
    onClick,
    variant = "primary",
}: TextLinkProps) {
    const className = `text-link text-link--${variant}`;

    if (href) {
        return (
            <a
                href={href}
                className={className}
            >
                {children}
            </a>
        );
    }

    return (
        <button
            className={className}
            onClick={onClick}
        >
            {children}
        </button>
    );
}

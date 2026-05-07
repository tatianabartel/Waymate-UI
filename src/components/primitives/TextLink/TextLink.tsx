import type { ReactNode } from "react";
import "./TextLink.css";

export type TextLinkProps = {
    children: ReactNode;
    href?: string;
    onClick?: () => void;
    variant?: "primary" | "muted";
    className?: string;
};

export function TextLink({
    children,
    href,
    onClick,
    variant = "primary",
    className: extraClass,
}: TextLinkProps) {
    const className = [`text-link text-link--${variant}`, extraClass]
        .filter(Boolean)
        .join(" ");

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

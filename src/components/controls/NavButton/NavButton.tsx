import type { ReactNode } from "react";
import "./NavButton.css";

export type NavButtonProps = {
    children: ReactNode;
    icon?: ReactNode;
    active?: boolean;
    onClick?: () => void;
};

export function NavButton({
    children,
    icon,
    active = false,
    onClick,
}: NavButtonProps) {
    return (
        <button
            type="button"
            className={`nav-button ${active ? "nav-button--active" : ""}`}
            onClick={onClick}
        >
            {icon && <span className="nav-button__icon">{icon}</span>}
            <span className="nav-button__text">{children}</span>
        </button>
    );
}

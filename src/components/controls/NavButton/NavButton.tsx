import type { ReactNode } from "react";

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
            className={`nav-button inline-flex items-center gap-2 whitespace-nowrap py-2.5 px-4 rounded-full border-0 text-sm font-medium cursor-pointer transition-all duration-200 shadow-[0_2px_6px_rgba(0,0,0,0.12)] hover:-translate-y-px ${
                active
                    ? "bg-(--color-primary) text-(--color-secondary) shadow-[0_4px_12px_rgba(17,173,50,0.25)]"
                    : "bg-(--color-card) text-(--color-text-primary) hover:bg-(--color-border)"
            }`}
            onClick={onClick}
        >
            {icon && (
                <span className="flex items-center [&_svg]:w-4 [&_svg]:h-4">
                    {icon}
                </span>
            )}
            <span className="leading-none">{children}</span>
        </button>
    );
}

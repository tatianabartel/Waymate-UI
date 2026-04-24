import type { ReactNode } from "react";
import "./SectionHeader.css";

export type SectionHeaderProps = {
    title: string;
    action?: ReactNode;
    className?: string;
};

export function SectionHeader({
    title,
    action,
    className = "",
}: SectionHeaderProps) {
    return (
        <div className={`section-header ${className}`.trim()}>
            <h2 className="section-header__title">{title}</h2>

            {action ? (
                <div className="section-header__action">{action}</div>
            ) : null}
        </div>
    );
}

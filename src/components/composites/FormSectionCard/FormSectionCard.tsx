import type { ReactNode } from "react";
import "./FormSectionCard.css";

export type FormSectionCardProps = {
    title: string;
    headerRight?: ReactNode;
    children: ReactNode;
};

export function FormSectionCard({
    title,
    headerRight,
    children,
}: FormSectionCardProps) {
    return (
        <div className="form-section-card">
            <div className="form-section-card__header">
                <h3 className="form-section-card__title">{title}</h3>
                {headerRight && (
                    <div className="form-section-card__header-right">
                        {headerRight}
                    </div>
                )}
            </div>

            <div className="form-section-card__content">{children}</div>
        </div>
    );
}

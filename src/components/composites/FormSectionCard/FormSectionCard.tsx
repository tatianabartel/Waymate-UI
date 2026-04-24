import type { ReactNode } from "react";
import "./FormSectionCard.css";

export type FormSectionCardProps = {
    title: string;
    children: ReactNode;
};

export function FormSectionCard({ title, children }: FormSectionCardProps) {
    return (
        <div className="form-section-card">
            <h3 className="form-section-card__title">{title}</h3>

            <div className="form-section-card__content">{children}</div>
        </div>
    );
}

import type { ReactNode } from "react";
import "./FieldLabel.css";

export type FieldLabelProps = {
    label: string;
    icon?: ReactNode;
};

export function FieldLabel({ label, icon }: FieldLabelProps) {
    return (
        <div className="field-label">
            {icon ? <span className="field-label__icon">{icon}</span> : null}
            <span className="field-label__text">{label}</span>
        </div>
    );
}

import type { ChangeEvent } from "react";
import "./Textarea.css";

export type TextareaProps = {
    label?: string;
    placeholder?: string;
    value?: string;
    disabled?: boolean;
    name?: string;
    rows?: number;
    maxLength?: number;
    onChange?: (event: ChangeEvent<HTMLTextAreaElement>) => void;
};

export function Textarea({
    label,
    placeholder,
    value,
    disabled = false,
    name,
    rows = 4,
    maxLength,
    onChange,
}: TextareaProps) {
    return (
        <div className="textarea-field">
            {label && <label className="textarea-field__label">{label}</label>}
            <textarea
                className="textarea-field__textarea"
                name={name}
                placeholder={placeholder}
                value={value}
                disabled={disabled}
                rows={rows}
                maxLength={maxLength}
                onChange={onChange}
            />
        </div>
    );
}

import type { ChangeEvent } from "react";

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
        <div className="flex flex-col gap-2 w-full">
            {label && (
                <label className="text-sm font-bold text-(--color-text-primary)">
                    {label}
                </label>
            )}
            <textarea
                className="w-full p-3 border border-(--color-border) rounded-xl bg-(--color-input-bg) text-(--color-text-primary) text-sm leading-6 resize-y outline-none transition-[border-color,box-shadow] duration-200 placeholder:text-(--color-text-secondary) focus:border-(--color-primary) focus:shadow-[0_0_0_4px_rgba(17,173,50,0.12)] disabled:bg-(--color-bg) disabled:cursor-not-allowed box-border"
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

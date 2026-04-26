import type {
    ChangeEvent,
    HTMLInputAutoCompleteAttribute,
    ReactNode,
} from "react";
import "./Input.css";

export type InputProps = {
    label?: string;
    type?: "text" | "email" | "password" | "number";
    placeholder?: string;
    value?: string;
    disabled?: boolean;
    name?: string;
    autoComplete?: HTMLInputAutoCompleteAttribute;
    onChange?: (event: ChangeEvent<HTMLInputElement>) => void;
    leftIcon?: ReactNode;
    rightIcon?: ReactNode;
};

export function Input({
    label,
    type = "text",
    placeholder,
    value,
    disabled = false,
    name,
    autoComplete,
    onChange,
    leftIcon,
    rightIcon,
}: InputProps) {
    return (
        <div className="input-field">
            {label && <label className="input-field__label">{label}</label>}

            <div className="input-field__wrapper">
                {leftIcon && (
                    <span className="input-field__icon">{leftIcon}</span>
                )}

                <input
                    className="input-field__input"
                    type={type}
                    name={name}
                    placeholder={placeholder}
                    value={value}
                    disabled={disabled}
                    autoComplete={autoComplete}
                    onChange={onChange}
                />

                {rightIcon && (
                    <span className="input-field__icon">{rightIcon}</span>
                )}
            </div>
        </div>
    );
}

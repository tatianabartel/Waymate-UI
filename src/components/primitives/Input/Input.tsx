import { forwardRef } from "react";
import type { InputHTMLAttributes, ReactNode } from "react";
import "./Input.css";

export type InputProps = InputHTMLAttributes<HTMLInputElement> & {
    label?: string;
    leftIcon?: ReactNode;
    rightIcon?: ReactNode;
};

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
    {
        label,
        leftIcon,
        rightIcon,
        className: _className,
        type = "text",
        ...props
    },
    ref
) {
    return (
        <div className="input-field">
            {label && <label className="input-field__label">{label}</label>}

            <div className="input-field__wrapper">
                {leftIcon && (
                    <span className="input-field__icon">{leftIcon}</span>
                )}

                <input
                    ref={ref}
                    className="input-field__input"
                    type={type}
                    {...props}
                />

                {rightIcon && (
                    <span className="input-field__icon">{rightIcon}</span>
                )}
            </div>
        </div>
    );
});

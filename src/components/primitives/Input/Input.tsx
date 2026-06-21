import { forwardRef } from "react";
import type { InputHTMLAttributes, ReactNode } from "react";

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
        className,
        type = "text",
        ...props
    },
    ref
) {
    return (
        <div className="flex flex-col gap-2 w-full">
            {label && (
                <label className="text-sm font-bold text-(--color-text-primary)">
                    {label}
                </label>
            )}

            <div className="group flex items-center gap-2.5 border border-(--color-border) rounded-xl px-3 bg-(--color-input-bg) transition-[border-color,box-shadow] duration-200 focus-within:border-(--color-primary) focus-within:shadow-[0_0_0_4px_rgba(17,173,50,0.12)] has-[input:disabled]:bg-(--color-bg) has-[input:disabled]:cursor-not-allowed">
                {leftIcon && (
                    <span className="flex items-center text-(--color-text-secondary) [&_svg]:w-4.5 [&_svg]:h-4.5 group-focus-within:text-(--color-primary)">
                        {leftIcon}
                    </span>
                )}

                <input
                    ref={ref}
                    className={[
                        "flex-1 py-3 border-0 outline-none text-sm bg-transparent text-(--color-text-primary)! placeholder:text-(--color-text-secondary)",
                        className,
                    ]
                        .filter(Boolean)
                        .join(" ")}
                    type={type}
                    {...props}
                />

                {rightIcon && (
                    <span className="flex items-center text-(--color-text-secondary) [&_svg]:w-4.5 [&_svg]:h-4.5">
                        {rightIcon}
                    </span>
                )}
            </div>
        </div>
    );
});

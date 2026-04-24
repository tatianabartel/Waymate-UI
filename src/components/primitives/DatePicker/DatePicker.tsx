import { useState, useRef, useEffect } from "react";
import { DayPicker } from "react-day-picker";
import { format } from "date-fns";
import type { Locale } from "date-fns";
import { CalendarIcon } from "../../icons/CalendarIcon";
import "react-day-picker/dist/style.css";
import "./DatePicker.css";

export type DatePickerProps = {
    label?: string;
    placeholder?: string;
    value?: Date;
    onChange?: (date: Date | undefined) => void;
    disabled?: boolean;
    locale?: Locale;
};

export function DatePicker({
    label,
    placeholder = "dd.mm.rr",
    value,
    onChange,
    disabled = false,
    locale,
}: DatePickerProps) {
    const [open, setOpen] = useState(false);
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        function handleClickOutside(e: MouseEvent) {
            if (ref.current && !ref.current.contains(e.target as Node)) {
                setOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () =>
            document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    return (
        <div
            className="datepicker"
            ref={ref}
        >
            {label && <label className="datepicker__label">{label}</label>}

            <div
                className={`datepicker__input ${disabled ? "datepicker__input--disabled" : ""}`}
                onClick={() => !disabled && setOpen((o) => !o)}
            >
                <span
                    className={`datepicker__value ${!value ? "datepicker__value--placeholder" : ""}`}
                >
                    {value ? format(value, "dd.MM.yyyy") : placeholder}
                </span>
                <CalendarIcon />
            </div>

            {open && (
                <div className="datepicker__popup">
                    <DayPicker
                        mode="single"
                        selected={value}
                        locale={locale}
                        onSelect={(date) => {
                            onChange?.(date);
                            setOpen(false);
                        }}
                    />
                </div>
            )}
        </div>
    );
}

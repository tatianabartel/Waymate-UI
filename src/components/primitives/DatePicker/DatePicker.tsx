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
    today?: Date;
    disablePastDates?: boolean;
};

function startOfDay(date: Date) {
    return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function startOfMonth(date: Date) {
    return new Date(date.getFullYear(), date.getMonth(), 1);
}

export function DatePicker({
    label,
    placeholder = "dd.mm.rr",
    value,
    onChange,
    disabled = false,
    locale,
    today = new Date(),
    disablePastDates = false,
}: DatePickerProps) {
    const currentDay = startOfDay(today);
    const currentMonth = startOfMonth(currentDay);
    const [open, setOpen] = useState(false);
    const [visibleMonth, setVisibleMonth] = useState(() => currentMonth);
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
                onClick={() => {
                    if (disabled) return;
                    setVisibleMonth(currentMonth);
                    setOpen((o) => !o);
                }}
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
                        today={currentDay}
                        startMonth={disablePastDates ? currentMonth : undefined}
                        month={visibleMonth}
                        onMonthChange={setVisibleMonth}
                        selected={value}
                        locale={locale}
                        disabled={
                            disablePastDates
                                ? { before: currentDay }
                                : undefined
                        }
                        modifiersClassNames={{
                            disabled: "datepicker__day--disabled",
                            today: "datepicker__day--today",
                        }}
                        onSelect={(date) => {
                            if (
                                disablePastDates &&
                                date &&
                                startOfDay(date) < currentDay
                            ) {
                                return;
                            }
                            onChange?.(date);
                            setOpen(false);
                        }}
                    />
                </div>
            )}
        </div>
    );
}

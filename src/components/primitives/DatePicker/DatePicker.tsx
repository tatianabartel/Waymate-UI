import { useState, useEffect } from "react";
import * as Popover from "@radix-ui/react-popover";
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
    disablePastDates = true,
}: DatePickerProps) {
    const currentDay = startOfDay(today);
    const currentDayTime = currentDay.getTime();
    const currentMonth = startOfMonth(currentDay);
    const [open, setOpen] = useState(false);
    const [visibleMonth, setVisibleMonth] = useState(() => currentMonth);

    const isPastDate = (date: Date) =>
        disablePastDates && startOfDay(date).getTime() < currentDayTime;

    const selectedDate = value && !isPastDate(value) ? value : undefined;
    const pastDateMatcher = disablePastDates
        ? { before: currentDay }
        : undefined;

    useEffect(() => {
        if (value && isPastDate(value)) {
            onChange?.(undefined);
        }
    }, [value, disablePastDates, currentDayTime]);

    function handleOpenChange(isOpen: boolean) {
        if (isOpen) setVisibleMonth(currentMonth);
        setOpen(isOpen);
    }

    return (
        <div className="datepicker">
            {label && <label className="datepicker__label">{label}</label>}

            <Popover.Root
                open={open}
                onOpenChange={handleOpenChange}
            >
                <Popover.Trigger
                    asChild
                    disabled={disabled}
                >
                    <button
                        type="button"
                        className={`datepicker__input ${disabled ? "datepicker__input--disabled" : ""}`}
                    >
                        <span
                            className={`datepicker__value ${!selectedDate ? "datepicker__value--placeholder" : ""}`}
                        >
                            {selectedDate
                                ? format(selectedDate, "dd.MM.yyyy")
                                : placeholder}
                        </span>
                        <CalendarIcon />
                    </button>
                </Popover.Trigger>

                <Popover.Portal>
                    <Popover.Content
                        className="datepicker__popup"
                        sideOffset={8}
                        align="start"
                        avoidCollisions
                    >
                        <DayPicker
                            mode="single"
                            today={currentDay}
                            startMonth={
                                disablePastDates ? currentMonth : undefined
                            }
                            month={visibleMonth}
                            onMonthChange={setVisibleMonth}
                            selected={selectedDate}
                            locale={locale}
                            disabled={pastDateMatcher}
                            modifiers={
                                pastDateMatcher
                                    ? { past: pastDateMatcher }
                                    : undefined
                            }
                            modifiersClassNames={{
                                disabled: "datepicker__day--disabled",
                                past: "datepicker__day--past",
                                today: "datepicker__day--today",
                            }}
                            onDayClick={(day, _modifiers, event) => {
                                if (!isPastDate(day)) return;
                                event.preventDefault();
                                event.stopPropagation();
                            }}
                            onSelect={(date) => {
                                if (date && isPastDate(date)) return;
                                onChange?.(date);
                                setOpen(false);
                            }}
                        />
                    </Popover.Content>
                </Popover.Portal>
            </Popover.Root>
        </div>
    );
}

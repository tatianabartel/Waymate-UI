export type SegmentedOption = {
    label: string;
    value: string;
};

export type SegmentedControlProps = {
    options: SegmentedOption[];
    value: string;
    onChange: (value: string) => void;
    role?: "tabs" | "group";
};

export function SegmentedControl({
    options,
    value,
    onChange,
    role = "group",
}: SegmentedControlProps) {
    return (
        <div
            className="inline-flex items-center gap-1 p-2.5 border border-(--color-border) rounded-full bg-(--color-bg) shadow-[0_1px_4px_rgba(0,0,0,0.12)]"
            role={role === "tabs" ? "tablist" : "group"}
        >
            {options.map((option) => {
                const isActive = option.value === value;

                return (
                    <button
                        key={option.value}
                        type="button"
                        role={role === "tabs" ? "tab" : undefined}
                        aria-selected={role === "tabs" ? isActive : undefined}
                        aria-pressed={role === "group" ? isActive : undefined}
                        className={`border-0 py-2.5 px-4.5 rounded-full cursor-pointer text-sm leading-none ${
                            isActive
                                ? "bg-(--color-card) text-(--color-text-primary) shadow-[0_1px_4px_rgba(0,0,0,0.12)]"
                                : "bg-transparent text-(--color-text-secondary)"
                        }`}
                        onClick={() => onChange(option.value)}
                    >
                        {option.label}
                    </button>
                );
            })}
        </div>
    );
}

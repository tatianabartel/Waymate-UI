import "./SegmentedControl.css";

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
            className="segmented-control"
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
                        className={`segmented-control__item ${
                            isActive ? "segmented-control__item--active" : ""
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

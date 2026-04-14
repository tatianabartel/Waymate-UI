import "./SegmentedControl.css";

export type SegmentedOption = {
    label: string;
    value: string;
};

export type SegmentedControlProps = {
    options: SegmentedOption[];
    value: string;
    onChange: (value: string) => void;
};

export function SegmentedControl({
    options,
    value,
    onChange,
}: SegmentedControlProps) {
    return (
        <div
            className="segmented-control"
            role="tablist"
            aria-label="Segmented control"
        >
            {options.map((option) => {
                const isActive = option.value === value;

                return (
                    <button
                        key={option.value}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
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

export type PopularRouteChipProps = {
    from: string;
    to: string;
    count: number;
    onClick?: () => void;
};

export function PopularRouteChip({
    from,
    to,
    count,
    onClick,
}: PopularRouteChipProps) {
    return (
        <button
            type="button"
            className="inline-flex items-center gap-2.5 py-2 px-4 bg-(--color-card) border border-(--color-border) rounded-full cursor-pointer transition-[background-color,border-color] duration-150 hover:bg-(--color-secondary-hover) hover:border-(--color-primary)"
            onClick={onClick}
        >
            <span className="text-[15px] font-medium text-(--color-text-primary) whitespace-nowrap">
                {from} → {to}
            </span>
            <span className="text-[13px] text-(--color-text-secondary)">
                {count}
            </span>
        </button>
    );
}

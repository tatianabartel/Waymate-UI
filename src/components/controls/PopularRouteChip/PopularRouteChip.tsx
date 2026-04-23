import "./PopularRouteChip.css";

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
            className="popular-route-chip"
            onClick={onClick}
        >
            <span className="popular-route-chip__route">
                {from} → {to}
            </span>
            <span className="popular-route-chip__count">{count}</span>
        </button>
    );
}

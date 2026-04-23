import { CarIcon } from "../../icons/CarIcon";
import "./CarCard.css";

export type CarCardProps = {
    model: string;
    onClick?: () => void;
};

function formatModel(model: string) {
    if (!model) return "";

    const parts = model.split(" ");

    if (parts.length === 1) {
        return parts[0].toUpperCase();
    }

    const brand = parts[0].toUpperCase();
    const rest = parts
        .slice(1)
        .map(
            (word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
        )
        .join(" ");

    return `${brand} ${rest}`;
}

export function CarCard({ model, onClick }: CarCardProps) {
    return (
        <button
            type="button"
            className="car-card"
            onClick={onClick}
        >
            <div className="car-card__icon-box">
                <CarIcon />
            </div>

            <span className="car-card__model">{formatModel(model)}</span>
        </button>
    );
}

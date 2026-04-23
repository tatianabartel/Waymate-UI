import { Avatar } from "../../primitives/Avatar";
import { Button } from "../../primitives/Button";
import { StarIcon } from "../../icons/StarIcon";
import { ClockIcon } from "../../icons/ClockIcon";
import { UserIcon } from "../../icons/UserIcon";
import "./AvailableRideCard.css";

export type AvailableRideCardProps = {
    from: string;
    to: string;
    datetime: string;
    seatsLeft: number;
    driverName: string;
    driverRating: number;
    price: number;
    onBook: () => void;
};

export function AvailableRideCard({
    from,
    to,
    datetime,
    seatsLeft,
    driverName,
    driverRating,
    price,
    onBook,
}: AvailableRideCardProps) {
    return (
        <div className="available-ride-card">
            <div className="available-ride-card__left">
                <span className="available-ride-card__route">
                    {from} → {to}
                </span>
                <div className="available-ride-card__meta">
                    <ClockIcon />
                    <span className="available-ride-card__meta-text">
                        {datetime}
                    </span>
                    <UserIcon />
                    <span className="available-ride-card__meta-text">
                        {seatsLeft} seats left
                    </span>
                </div>
            </div>

            <div className="available-ride-card__driver">
                <Avatar
                    name={driverName}
                    size="sm"
                />
                <div className="available-ride-card__driver-info">
                    <span className="available-ride-card__driver-name">
                        {driverName}
                    </span>
                    <div className="available-ride-card__driver-rating">
                        <StarIcon />
                        <span className="available-ride-card__driver-rating-value">
                            {driverRating}
                        </span>
                    </div>
                </div>
            </div>

            <div className="available-ride-card__right">
                <span className="available-ride-card__price">{price}€</span>
                <Button
                    variant="black"
                    onClick={onBook}
                >
                    Book
                </Button>
            </div>
        </div>
    );
}

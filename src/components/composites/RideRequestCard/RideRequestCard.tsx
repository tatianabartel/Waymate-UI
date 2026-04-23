import { Avatar } from "../../primitives/Avatar";
import { Button } from "../../primitives/Button";
import { StarIcon } from "../../icons/StarIcon";
import { MapPinIcon } from "../../icons/MapPinIcon";
import { ClockIcon } from "../../icons/ClockIcon";
import "./RideRequestCard.css";

export type RideRequestCardProps = {
    name: string;
    rating: number;
    seatsRequired: number;
    from: string;
    to: string;
    datetime: string;
    onAccept: () => void;
    onDecline: () => void;
};

export function RideRequestCard({
    name,
    rating,
    seatsRequired,
    from,
    to,
    datetime,
    onAccept,
    onDecline,
}: RideRequestCardProps) {
    return (
        <div className="ride-request-card">
            <div className="ride-request-card__passenger">
                <Avatar
                    name={name}
                    size="lg"
                />
                <div className="ride-request-card__passenger-info">
                    <span className="ride-request-card__name">{name}</span>
                    <div className="ride-request-card__rating">
                        <StarIcon />
                        <span className="ride-request-card__rating-value">
                            {rating}
                        </span>
                    </div>
                    <span className="ride-request-card__seats">
                        {seatsRequired} seat(s) required
                    </span>
                </div>
            </div>

            <div className="ride-request-card__route">
                <div className="ride-request-card__route-origin">
                    <span className="ride-request-card__route-dot" />
                    <span className="ride-request-card__route-label">
                        {from}
                    </span>
                </div>
                <div className="ride-request-card__route-line" />
                <div className="ride-request-card__route-destination">
                    <MapPinIcon />
                    <span className="ride-request-card__route-label">{to}</span>
                </div>
                <div className="ride-request-card__meta">
                    <ClockIcon />
                    <span className="ride-request-card__meta-text">
                        {datetime}
                    </span>
                </div>
            </div>

            <div className="ride-request-card__actions">
                <Button
                    variant="black"
                    onClick={onAccept}
                >
                    ✓ Accept
                </Button>
                <Button
                    variant="red"
                    onClick={onDecline}
                >
                    ✕ Decline
                </Button>
            </div>
        </div>
    );
}

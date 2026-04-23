import { Avatar } from "../../primitives/Avatar";
import { Button } from "../../primitives/Button";
import { StarIcon } from "../../icons/StarIcon";
import "./PassengerCard.css";

export type PassengerCardProps = {
    name: string;
    rating: number;
    seatsReserved: number;
    onSendMessage: () => void;
    onCancelBooking: () => void;
};

export function PassengerCard({
    name,
    rating,
    seatsReserved,
    onSendMessage,
    onCancelBooking,
}: PassengerCardProps) {
    return (
        <div className="passenger-card">
            <div className="passenger-card__left">
                <Avatar
                    name={name}
                    size="lg"
                />
                <div className="passenger-card__info">
                    <span className="passenger-card__name">{name}</span>
                    <div className="passenger-card__rating">
                        <StarIcon />
                        <span className="passenger-card__rating-value">
                            {rating}
                        </span>
                    </div>
                    <span className="passenger-card__seats">
                        {seatsReserved} seat(s) reserved
                    </span>
                </div>
            </div>

            <div className="passenger-card__actions">
                <Button
                    variant="black"
                    onClick={onSendMessage}
                >
                    Send message
                </Button>
                <Button
                    variant="red"
                    onClick={onCancelBooking}
                >
                    Cancel booking
                </Button>
            </div>
        </div>
    );
}

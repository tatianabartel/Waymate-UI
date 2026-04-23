import { Avatar } from "../../primitives/Avatar";
import { Button } from "../../primitives/Button";
import { StarIcon } from "../../icons/StarIcon";
import { MapPinIcon } from "../../icons/MapPinIcon";
import { ClockIcon } from "../../icons/ClockIcon";
import { UserIcon } from "../../icons/UserIcon";
import "./RideCard.css";

type RideCardBaseProps = {
    from: string;
    to: string;
    datetime: string;
    price: number;
};

type DriverPastProps = RideCardBaseProps & {
    variant: "driver-past";
    onRatePassengers: () => void;
};

type DriverUpcomingProps = RideCardBaseProps & {
    variant: "driver-upcoming";
    seatsLeft: number | "full";
    onViewPassengers: () => void;
    onCancelRide: () => void;
};

type PassengerUpcomingProps = RideCardBaseProps & {
    variant: "passenger-upcoming";
    driverName: string;
    driverRating: number;
    seatsLeft?: number;
    status: "pending" | "confirmed";
    onCancelBooking: () => void;
};

type PassengerPastProps = RideCardBaseProps & {
    variant: "passenger-past";
    driverName: string;
    driverRating: number;
    onRateDriver: () => void;
};

export type RideCardProps =
    | DriverUpcomingProps
    | DriverPastProps
    | PassengerUpcomingProps
    | PassengerPastProps;

export function RideCard(props: RideCardProps) {
    const { from, to, datetime, price } = props;

    return (
        <div className="ride-card">
            <div className="ride-card__left">
                <div className="ride-card__route">
                    <div className="ride-card__route-origin">
                        <span className="ride-card__route-dot" />
                        <span className="ride-card__route-label">{from}</span>
                    </div>
                    <div className="ride-card__route-line" />
                    <div className="ride-card__route-destination">
                        <MapPinIcon />
                        <span className="ride-card__route-label">{to}</span>
                    </div>
                </div>

                <div className="ride-card__meta">
                    <ClockIcon />
                    <span className="ride-card__meta-text">{datetime}</span>

                    {props.variant === "driver-upcoming" && (
                        <>
                            <UserIcon />
                            <span className="ride-card__meta-text">
                                {props.seatsLeft === "full"
                                    ? "Full"
                                    : `${props.seatsLeft} seats left`}
                            </span>
                        </>
                    )}

                    {props.variant === "passenger-upcoming" &&
                        props.seatsLeft !== undefined && (
                            <>
                                <UserIcon />
                                <span className="ride-card__meta-text">
                                    {props.seatsLeft} seats left
                                </span>
                            </>
                        )}
                </div>
            </div>

            <div className="ride-card__right">
                {(props.variant === "passenger-upcoming" ||
                    props.variant === "passenger-past") && (
                    <div className="ride-card__driver">
                        <Avatar
                            name={props.driverName}
                            size="md"
                        />
                        <div className="ride-card__driver-info">
                            <span className="ride-card__driver-name">
                                {props.driverName}
                            </span>
                            <div className="ride-card__driver-rating">
                                <StarIcon />
                                <span className="ride-card__driver-rating-value">
                                    {props.driverRating}
                                </span>
                            </div>
                        </div>
                    </div>
                )}

                <div className="ride-card__price-actions">
                    <span className="ride-card__price">{price}€</span>

                    {props.variant === "driver-upcoming" && (
                        <>
                            <div className="ride-card__actions">
                                <Button
                                    variant="secondary"
                                    onClick={props.onViewPassengers}
                                >
                                    View passengers
                                </Button>
                                <Button
                                    variant="red"
                                    onClick={props.onCancelRide}
                                >
                                    Cancel ride
                                </Button>
                            </div>
                            <span className="ride-card__seats-bottom">
                                {props.seatsLeft === "full"
                                    ? "Full"
                                    : `${props.seatsLeft} seats left`}
                            </span>
                        </>
                    )}

                    {props.variant === "driver-past" && (
                        <Button
                            variant="black"
                            onClick={props.onRatePassengers}
                        >
                            Rate passengers
                        </Button>
                    )}

                    {props.variant === "passenger-upcoming" && (
                        <div className="ride-card__actions">
                            {props.status === "pending" ? (
                                <Button variant="secondary">
                                    Pending confirmation
                                </Button>
                            ) : (
                                <Button
                                    variant="red"
                                    onClick={props.onCancelBooking}
                                >
                                    Cancel booking
                                </Button>
                            )}
                        </div>
                    )}

                    {props.variant === "passenger-past" && (
                        <Button
                            variant="black"
                            onClick={props.onRateDriver}
                        >
                            Rate driver
                        </Button>
                    )}
                </div>
            </div>
        </div>
    );
}

import { Button } from "../../primitives/Button";
import { FieldLabel } from "../../primitives/FieldLabel";
import { FormSectionCard } from "../FormSectionCard";
import { Input } from "../../primitives/Input";
import { CalendarIcon } from "../../icons/CalendarIcon";
import { CarIcon } from "../../icons/CarIcon";
import { CircleIcon } from "../../icons/CircleIcon";
import { ClockIcon } from "../../icons/ClockIcon";
import { CoinsIcon } from "../../icons/CoinsIcon";
import { MapPinIcon } from "../../icons/MapPinIcon";
import { UserIcon } from "../../icons/UserIcon";
import "./OfferRideForm.css";

export type OfferRideFormProps = {
    title?: string;
    subtitle?: string;
    onPublishClick?: () => void;
};

export function OfferRideForm({
    title = "Offer a ride",
    subtitle = "Share your journey and earn money",
    onPublishClick,
}: OfferRideFormProps) {
    return (
        <div className="offer-ride-form">
            <div className="offer-ride-form__header">
                <h1 className="offer-ride-form__title">{title}</h1>
                <p className="offer-ride-form__subtitle">{subtitle}</p>
            </div>

            <div className="offer-ride-form__sections">
                <FormSectionCard title="Route">
                    <div className="offer-ride-form__field">
                        <FieldLabel
                            label="Pickup location"
                            icon={<CircleIcon />}
                        />
                        <Input placeholder="Enter pickup location" />
                    </div>

                    <div className="offer-ride-form__field">
                        <FieldLabel
                            label="Dropoff location"
                            icon={<MapPinIcon />}
                        />
                        <Input placeholder="Enter destination" />
                    </div>
                </FormSectionCard>

                <FormSectionCard title="Date & Time">
                    <div className="offer-ride-form__grid offer-ride-form__grid--two-columns">
                        <div className="offer-ride-form__field">
                            <FieldLabel
                                label="Date"
                                icon={<CalendarIcon />}
                            />
                            <Input placeholder="dd.mm.rr" />
                        </div>

                        <div className="offer-ride-form__field">
                            <FieldLabel
                                label="Time"
                                icon={<ClockIcon />}
                            />
                            <Input placeholder="--:--" />
                        </div>
                    </div>
                </FormSectionCard>

                <FormSectionCard title="Available seats & Price per seat">
                    <div className="offer-ride-form__grid offer-ride-form__grid--two-columns">
                        <div className="offer-ride-form__field">
                            <FieldLabel
                                label="Available seats"
                                icon={<UserIcon />}
                            />
                            <Input placeholder="e.g., 3" />
                        </div>

                        <div className="offer-ride-form__field">
                            <FieldLabel
                                label="Price per seat"
                                icon={<CoinsIcon />}
                            />
                            <Input placeholder="e.g., 12" />
                        </div>
                    </div>
                </FormSectionCard>

                <FormSectionCard title="Car details">
                    <div className="offer-ride-form__grid offer-ride-form__grid--two-columns">
                        <div className="offer-ride-form__field">
                            <FieldLabel
                                label="Car model"
                                icon={<CarIcon />}
                            />
                            <Input placeholder="e.g., Skoda Fabia" />
                        </div>

                        <div className="offer-ride-form__field">
                            <FieldLabel label="License plate (SPZ)" />
                            <Input placeholder="e.g., ABC 1234" />
                        </div>
                    </div>
                </FormSectionCard>
            </div>

            <div className="offer-ride-form__actions">
                <Button
                    fullWidth
                    onClick={onPublishClick}
                >
                    Publish ride
                </Button>
            </div>
        </div>
    );
}

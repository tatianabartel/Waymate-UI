import { useState } from "react";
import { Avatar } from "../../primitives/Avatar";
import { Button } from "../../primitives/Button";
import { RatingStars } from "../../primitives/RatingStars";
import { Input } from "../../primitives/Input";
import "./RatePassengerCard.css";

export type RatePassengerCardLabels = {
    placeholder?: string;
    submitRating?: string;
};

export type RatePassengerCardProps = {
    name: string;
    onSubmit: (rating: number, review: string) => void;
    labels?: RatePassengerCardLabels;
};

export function RatePassengerCard({
    name,
    onSubmit,
    labels,
}: RatePassengerCardProps) {
    const [rating, setRating] = useState(0);
    const [review, setReview] = useState("");

    return (
        <div className="rate-passenger-card">
            <div className="rate-passenger-card__header">
                <Avatar
                    name={name}
                    size="lg"
                />
                <div className="rate-passenger-card__header-right">
                    <div className="rate-passenger-card__top">
                        <span className="rate-passenger-card__name">
                            {name}
                        </span>
                        <RatingStars
                            value={rating}
                            size="lg"
                            interactive
                            onChange={setRating}
                        />
                    </div>
                    <div className="rate-passenger-card__bottom">
                        <Input
                            placeholder={
                                labels?.placeholder ?? "Write a review..."
                            }
                            value={review}
                            onChange={(e) => setReview(e.target.value)}
                        />
                        <Button
                            variant="black"
                            onClick={() => onSubmit(rating, review)}
                        >
                            {labels?.submitRating ?? "Submit rating"}
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
}

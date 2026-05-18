import { useState } from "react";
import { Avatar } from "../../primitives/Avatar";
import { Button } from "../../primitives/Button";
import { RatingStars } from "../../primitives/RatingStars";
import { Input } from "../../primitives/Input";
import "./RatePassengerCard.css";

export type RatePassengerCardLabels = {
    placeholder?: string;
    submitRating?: string;
    alreadyReviewed?: string;
};

export type RatePassengerCardProps = {
    name: string;
    onSubmit: (rating: number, review: string) => void;
    labels?: RatePassengerCardLabels;
    /** Disable all inputs and the submit button while a mutation is in flight. */
    isSubmitting?: boolean;
    /** When set, shows the submitted rating and locks the form. */
    submittedRating?: number | null;
};

export function RatePassengerCard({
    name,
    onSubmit,
    labels,
    isSubmitting = false,
    submittedRating,
}: RatePassengerCardProps) {
    const [rating, setRating] = useState(submittedRating ?? 0);
    const [review, setReview] = useState("");

    const isLocked = submittedRating != null;
    const disabled = isLocked || isSubmitting;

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
                            interactive={!disabled}
                            onChange={disabled ? undefined : setRating}
                        />
                    </div>
                    {!isLocked && (
                        <div className="rate-passenger-card__bottom">
                            <Input
                                placeholder={
                                    labels?.placeholder ?? "Write a review..."
                                }
                                value={review}
                                onChange={(e) => setReview(e.target.value)}
                                disabled={isSubmitting}
                            />
                            <Button
                                variant="black"
                                onClick={() => onSubmit(rating, review)}
                                disabled={disabled || rating === 0}
                            >
                                {isSubmitting
                                    ? "…"
                                    : (labels?.submitRating ?? "Submit rating")}
                            </Button>
                        </div>
                    )}
                    {isLocked && (
                        <p className="rate-passenger-card__reviewed-label">
                            {labels?.alreadyReviewed ?? "Rating submitted"}
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
}

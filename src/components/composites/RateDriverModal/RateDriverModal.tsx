import { useEffect, useState } from "react";
import "./RateDriverModal.css";

import { Modal } from "../../primitives/Modal";
import { Button } from "../../primitives/Button";
import { RatingStars } from "../../primitives/RatingStars";

export interface RateDriverModalProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onSubmit: (data: { rating: number; review: string }) => void;
    driverName?: string;
    initialRating?: number;
    initialReview?: string;
    title?: string;
    submitLabel?: string;
    placeholder?: string;
    isSubmitting?: boolean;
}

export function RateDriverModal({
    open,
    onOpenChange,
    onSubmit,
    driverName,
    initialRating = 0,
    initialReview = "",
    title,
    submitLabel = "Submit rating",
    placeholder = "Write a review...",
    isSubmitting = false,
}: RateDriverModalProps) {
    const [rating, setRating] = useState(initialRating);
    const [review, setReview] = useState(initialReview);

    useEffect(() => {
        if (open) {
            setRating(initialRating);
            setReview(initialReview);
        }
    }, [open, initialRating, initialReview]);

    const resolvedTitle =
        title ?? (driverName ? `Rate ${driverName}` : "Rate your driver");

    const handleSubmit = () => {
        if (rating === 0 || isSubmitting) {
            return;
        }

        onSubmit({
            rating,
            review: review.trim(),
        });
    };

    return (
        <Modal
            open={open}
            onClose={() => onOpenChange(false)}
        >
            <div className="rate-driver-modal">
                <div className="rate-driver-modal__header">
                    <h2 className="rate-driver-modal__title">
                        {resolvedTitle}
                    </h2>
                </div>

                <div className="rate-driver-modal__content">
                    <div className="rate-driver-modal__stars">
                        <RatingStars
                            value={rating}
                            onChange={setRating}
                            interactive
                            size="lg"
                        />
                    </div>

                    <textarea
                        className="rate-driver-modal__textarea"
                        placeholder={placeholder}
                        value={review}
                        onChange={(event) => setReview(event.target.value)}
                        rows={4}
                    />

                    <div className="rate-driver-modal__actions">
                        <Button
                            onClick={handleSubmit}
                            disabled={rating === 0 || isSubmitting}
                        >
                            {submitLabel}
                        </Button>
                    </div>
                </div>
            </div>
        </Modal>
    );
}

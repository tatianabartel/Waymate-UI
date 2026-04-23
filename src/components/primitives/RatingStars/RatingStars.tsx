import { useState } from "react";
import "./RatingStars.css";

export type RatingStarsProps = {
    value: number;
    max?: number;
    size?: "sm" | "md" | "lg";
    interactive?: boolean;
    onChange?: (value: number) => void;
};

function StarIcon({ filled }: { filled: boolean }) {
    return (
        <svg
            viewBox="0 0 24 24"
            className={`rating-stars__star ${
                filled
                    ? "rating-stars__star--filled"
                    : "rating-stars__star--empty"
            }`}
            aria-hidden="true"
        >
            <path d="M12 2.5l2.93 5.94 6.55.95-4.74 4.62 1.12 6.52L12 17.46 6.14 20.53l1.12-6.52L2.52 9.39l6.55-.95L12 2.5z" />
        </svg>
    );
}

export function RatingStars({
    value,
    max = 5,
    size = "md",
    interactive = false,
    onChange,
}: RatingStarsProps) {
    const [hoverValue, setHoverValue] = useState(0);

    const normalizedValue = Math.max(0, Math.min(value, max));
    const displayedValue = interactive
        ? hoverValue || normalizedValue
        : normalizedValue;

    return (
        <div
            className={`rating-stars rating-stars--${size} ${
                interactive ? "rating-stars--interactive" : ""
            }`}
            aria-label={`Rating: ${normalizedValue} out of ${max}`}
        >
            {Array.from({ length: max }, (_, index) => {
                const starValue = index + 1;
                const isFilled = starValue <= displayedValue;

                if (!interactive) {
                    return (
                        <StarIcon
                            key={index}
                            filled={isFilled}
                        />
                    );
                }

                return (
                    <button
                        key={index}
                        type="button"
                        className="rating-stars__button"
                        onClick={() => onChange?.(starValue)}
                        onMouseEnter={() => setHoverValue(starValue)}
                        onMouseLeave={() => setHoverValue(0)}
                        aria-label={`Rate ${starValue} star${starValue > 1 ? "s" : ""}`}
                    >
                        <StarIcon filled={isFilled} />
                    </button>
                );
            })}
        </div>
    );
}

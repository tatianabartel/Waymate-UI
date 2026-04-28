import { StarIcon } from "../../icons/StarIcon";
import "./RatingSummaryCard.css";

export type RatingSummaryCardProps = {
    rating: number;
    totalRatings: number;
    totalRatingsLabel?: string;
};

export function RatingSummaryCard({
    rating,
    totalRatings,
    totalRatingsLabel,
}: RatingSummaryCardProps) {
    return (
        <div className="rating-summary-card">
            <div className="rating-summary-card__left">
                <span className="rating-summary-card__rating">{rating}</span>
                <StarIcon />
            </div>
            <div className="rating-summary-card__right">
                <span className="rating-summary-card__label">
                    {totalRatingsLabel ?? "Total Ratings"}
                </span>
                <span className="rating-summary-card__total">
                    {totalRatings}
                </span>
            </div>
        </div>
    );
}

import { Avatar } from "../../primitives/Avatar";
import { RatingStars } from "../../primitives/RatingStars";
import "./RatingCard.css";

export type RatingCardProps = {
    name: string;
    from: string;
    to: string;
    rating: number;
    review: string;
};

export function RatingCard({
    name,
    from,
    to,
    rating,
    review,
}: RatingCardProps) {
    return (
        <div className="rating-card">
            <div className="rating-card__left">
                <Avatar
                    name={name}
                    size="lg"
                />
                <div className="rating-card__info">
                    <span className="rating-card__name">{name}</span>
                    <span className="rating-card__route">
                        {from} → {to}
                    </span>
                    <span className="rating-card__review">{review}</span>
                </div>
            </div>
            <div className="rating-card__right">
                <RatingStars
                    value={rating}
                    size="md"
                    interactive={false}
                />
            </div>
        </div>
    );
}

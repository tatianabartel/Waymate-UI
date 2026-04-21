import { Avatar } from "../Avatar";
import { RatingStars } from "../RatingStars";
import "./RatingCard.css";

export type RatingCardProps = {
  reviewerName: string;
  route: string;
  review: string;
  rating: number;
  avatarSrc?: string;
};

export function RatingCard({
  reviewerName,
  route,
  review,
  rating,
  avatarSrc,
}: RatingCardProps) {
  return (
    <article className="rating-card">
      <div className="rating-card__header">
        <div className="rating-card__left">
          <Avatar name={reviewerName} src={avatarSrc} size="md" />

          <div className="rating-card__meta">
            <h3 className="rating-card__name">{reviewerName}</h3>
            <p className="rating-card__route">{route}</p>
          </div>
        </div>

        <div className="rating-card__stars">
          <RatingStars value={rating} size="md" />
        </div>
      </div>

      <p className="rating-card__review">{review}</p>
    </article>
  );
}

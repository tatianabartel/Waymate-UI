import { Avatar } from "../../primitives/Avatar";
import { Button } from "../../primitives/Button";
import { TextLink } from "../../primitives/TextLink";
import { StarIcon } from "../../icons/StarIcon";
import { PenIcon } from "../../icons/PenIcon";
import "./ProfileHeroCard.css";

export type ProfileHeroCardLabels = {
    viewAllRatings?: string;
    memberSince?: string;
    editProfile?: string;
};

export type ProfileHeroCardProps = {
    name: string;
    email: string;
    rating: string;
    memberSince: string;
    avatarSrc?: string;
    onViewRatingsClick?: () => void;
    onEditProfileClick?: () => void;
    labels?: ProfileHeroCardLabels;
};

export function ProfileHeroCard({
    name,
    email,
    rating,
    memberSince,
    avatarSrc,
    onViewRatingsClick,
    onEditProfileClick,
    labels,
}: ProfileHeroCardProps) {
    return (
        <div className="profile-hero-card">
            <div className="profile-hero-card__left">
                <Avatar
                    name={name}
                    src={avatarSrc}
                    size="lg"
                />

                <div className="profile-hero-card__content">
                    <div className="profile-hero-card__identity">
                        <h1 className="profile-hero-card__name">{name}</h1>
                        <p className="profile-hero-card__email">{email}</p>
                    </div>

                    <div className="profile-hero-card__meta">
                        <div className="profile-hero-card__rating">
                            <span className="profile-hero-card__rating-icon">
                                <StarIcon />
                            </span>
                            <span className="profile-hero-card__rating-value">
                                {rating}
                            </span>
                        </div>

                        <TextLink onClick={onViewRatingsClick}>
                            {labels?.viewAllRatings ?? "view all ratings"} →
                        </TextLink>
                    </div>

                    <p className="profile-hero-card__member-since">
                        {labels?.memberSince ?? "Member since"} {memberSince}
                    </p>
                </div>
            </div>

            <div className="profile-hero-card__right">
                <Button onClick={onEditProfileClick}>
                    <span className="profile-hero-card__button-content">
                        {labels?.editProfile ?? "Edit profile"}
                        <PenIcon />
                    </span>
                </Button>
            </div>
        </div>
    );
}

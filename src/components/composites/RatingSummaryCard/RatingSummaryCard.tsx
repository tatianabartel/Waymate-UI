import { StarIcon } from "../../icons/StarIcon";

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
        <div className="flex justify-between items-center py-5 px-6 bg-(--color-card) border border-(--color-border) rounded-2xl">
            <div className="flex items-center gap-2 [&_svg]:w-8 [&_svg]:h-8 [&_svg]:text-(--color-dark-yellow) [&_svg]:fill-(--color-dark-yellow)">
                <span className="text-[32px] font-bold text-(--color-text-primary)">
                    {rating}
                </span>
                <StarIcon />
            </div>
            <div className="flex flex-col items-end gap-0.5">
                <span className="text-sm text-(--color-text-secondary)">
                    {totalRatingsLabel ?? "Total Ratings"}
                </span>
                <span className="text-[28px] font-bold text-(--color-text-primary)">
                    {totalRatings}
                </span>
            </div>
        </div>
    );
}

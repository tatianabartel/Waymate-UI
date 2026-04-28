import type { Meta, StoryObj } from "@storybook/react";
import { RatingCard } from "./RatingCard";

const meta: Meta<typeof RatingCard> = {
    title: "Composites/RatingCard",
    component: RatingCard,
    parameters: { layout: "padded" },
};

export default meta;
type Story = StoryObj<typeof RatingCard>;

export const Default: Story = {
    args: {
        name: "Bob Smith",
        from: "Martin",
        to: "Brno",
        rating: 4,
        review: "Good driver, safe and comfortable ride. Music was a bit loud though.",
    },
};

export const FiveStars: Story = {
    args: {
        name: "Alice Brown",
        from: "Brno",
        to: "Bratislava",
        rating: 5,
        review: "Excellent communication and very respectful. Perfect passenger!",
    },
};

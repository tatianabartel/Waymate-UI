import type { Meta, StoryObj } from "@storybook/react";
import { RatingSummaryCard } from "./RatingSummaryCard";

const meta: Meta<typeof RatingSummaryCard> = {
    title: "Composites/RatingSummaryCard",
    component: RatingSummaryCard,
    parameters: { layout: "padded" },
};

export default meta;
type Story = StoryObj<typeof RatingSummaryCard>;

export const Default: Story = {
    args: {
        rating: 4.9,
        totalRatings: 3,
    },
};

import type { Meta, StoryObj } from "@storybook/react-vite";
import { RatingStars } from "./RatingStars";

const meta: Meta<typeof RatingStars> = {
    title: "Components/RatingStars",
    component: RatingStars,
};

export default meta;

type Story = StoryObj<typeof RatingStars>;

export const FourStars: Story = {
    args: {
        value: 4,
    },
};

export const FiveStars: Story = {
    args: {
        value: 5,
    },
};

export const ThreeStars: Story = {
    args: {
        value: 3,
    },
};

export const Small: Story = {
    args: {
        value: 4,
        size: "sm",
    },
};

export const Large: Story = {
    args: {
        value: 5,
        size: "lg",
    },
};

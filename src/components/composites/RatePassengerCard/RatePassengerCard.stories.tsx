import type { Meta, StoryObj } from "@storybook/react";
import { RatePassengerCard } from "./RatePassengerCard";

const meta: Meta<typeof RatePassengerCard> = {
    title: "Composites/RatePassengerCard",
    component: RatePassengerCard,
    parameters: { layout: "padded" },
};

export default meta;
type Story = StoryObj<typeof RatePassengerCard>;

export const Default: Story = {
    args: {
        name: "Bob Smith",
        onSubmit: (rating, review) => console.log({ rating, review }),
    },
};

export const AliceBrown: Story = {
    args: {
        name: "Alice Brown",
        onSubmit: (rating, review) => console.log({ rating, review }),
    },
};

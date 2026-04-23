import type { Meta, StoryObj } from "@storybook/react";
import { RideRequestCard } from "./RideRequestCard";

const meta: Meta<typeof RideRequestCard> = {
    title: "Composites/RideRequestCard",
    component: RideRequestCard,
    parameters: { layout: "padded" },
};

export default meta;
type Story = StoryObj<typeof RideRequestCard>;

export const Default: Story = {
    args: {
        name: "Bob Smith",
        rating: 4.9,
        seatsRequired: 1,
        from: "Martin",
        to: "Brno",
        datetime: "March 15 at 8:00",
        onAccept: () => {},
        onDecline: () => {},
    },
};

export const MultipleSeats: Story = {
    args: {
        name: "Carol Davis",
        rating: 4.8,
        seatsRequired: 3,
        from: "Martin",
        to: "Brno",
        datetime: "March 15 at 8:00",
        onAccept: () => {},
        onDecline: () => {},
    },
};

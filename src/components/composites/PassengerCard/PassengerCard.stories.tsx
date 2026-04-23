import type { Meta, StoryObj } from "@storybook/react";
import { PassengerCard } from "./PassengerCard";

const meta: Meta<typeof PassengerCard> = {
    title: "Composites/PassengerCard",
    component: PassengerCard,
    parameters: { layout: "padded" },
};

export default meta;
type Story = StoryObj<typeof PassengerCard>;

export const Default: Story = {
    args: {
        name: "Bob Smith",
        rating: 4.9,
        seatsReserved: 1,
        onSendMessage: () => {},
        onCancelBooking: () => {},
    },
};

export const FullRating: Story = {
    args: {
        name: "Alice Brown",
        rating: 5,
        seatsReserved: 1,
        onSendMessage: () => {},
        onCancelBooking: () => {},
    },
};

import type { Meta, StoryObj } from "@storybook/react";
import { AvailableRideCard } from "./AvailableRideCard";

const meta: Meta<typeof AvailableRideCard> = {
    title: "Composites/AvailableRideCard",
    component: AvailableRideCard,
    parameters: { layout: "padded" },
};

export default meta;
type Story = StoryObj<typeof AvailableRideCard>;

export const Default: Story = {
    args: {
        from: "Martin",
        to: "Brno",
        datetime: "March 15 at 8:00",
        seatsLeft: 2,
        driverName: "Sarah Johnson",
        driverRating: 4.9,
        price: 10,
        onBook: () => {},
    },
};

export const OneSeatsLeft: Story = {
    args: {
        from: "Žilina",
        to: "Praha",
        datetime: "March 15 at 10:00",
        seatsLeft: 1,
        driverName: "Mike Chen",
        driverRating: 4.8,
        price: 21,
        onBook: () => {},
    },
};

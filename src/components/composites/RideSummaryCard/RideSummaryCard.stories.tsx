import type { Meta, StoryObj } from "@storybook/react-vite";
import { RideSummaryCard } from "./RideSummaryCard";

const meta: Meta<typeof RideSummaryCard> = {
    title: "Components/RideSummaryCard",
    component: RideSummaryCard,
};

export default meta;

type Story = StoryObj<typeof RideSummaryCard>;

export const Default: Story = {
    args: {
        pickup: "Martin",
        dropoff: "Brno",
        dateTime: "March 15 at 8:00",
        seatsLeft: "2 seats left",
        price: "10€",
    },
};

export const SecondRide: Story = {
    args: {
        pickup: "Brno",
        dropoff: "Martin",
        dateTime: "March 21 at 10:00",
        seatsLeft: "1 seat left",
        price: "12€",
    },
};

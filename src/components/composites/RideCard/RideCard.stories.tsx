import type { Meta, StoryObj } from "@storybook/react";
import { RideCard } from "./RideCard";

const meta: Meta<typeof RideCard> = {
    title: "Composites/RideCard",
    component: RideCard,
    parameters: { layout: "padded" },
};

export default meta;
type Story = StoryObj<typeof RideCard>;

export const DriverUpcoming: Story = {
    args: {
        variant: "driver-upcoming",
        from: "Martin",
        to: "Brno",
        datetime: "March 15 at 8:00",
        price: 10,
        seatsLeft: 2,
        onViewPassengers: () => {},
        onCancelRide: () => {},
    },
};

export const DriverUpcomingFull: Story = {
    args: {
        variant: "driver-upcoming",
        from: "Brno",
        to: "Martin",
        datetime: "March 21 at 10:00",
        price: 12,
        seatsLeft: "full",
        onViewPassengers: () => {},
        onCancelRide: () => {},
    },
};

export const PassengerUpcomingPending: Story = {
    args: {
        variant: "passenger-upcoming",
        from: "Martin",
        to: "Brno",
        datetime: "March 15 at 8:00",
        price: 10,
        driverName: "Sarah Johnson",
        driverRating: 4.9,
        seatsLeft: 2,
        status: "pending",
        onCancelBooking: () => {},
    },
};

export const PassengerUpcomingConfirmed: Story = {
    args: {
        variant: "passenger-upcoming",
        from: "Brno",
        to: "Martin",
        datetime: "March 21 at 10:00",
        price: 12,
        driverName: "Mike Chen",
        driverRating: 4.8,
        seatsLeft: 1,
        status: "confirmed",
        onCancelBooking: () => {},
    },
};

export const PassengerPast: Story = {
    args: {
        variant: "passenger-past",
        from: "Martin",
        to: "Brno",
        datetime: "March 15 at 8:00",
        price: 10,
        driverName: "Sarah Johnson",
        driverRating: 4.9,
        onRateDriver: () => {},
    },
};

export const DriverPast: Story = {
    args: {
        variant: "driver-past",
        from: "Martin",
        to: "Brno",
        datetime: "March 15 at 8:00",
        price: 10,
        onRatePassengers: () => {},
    },
};

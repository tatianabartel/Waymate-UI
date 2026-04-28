import type { Meta, StoryObj } from "@storybook/react-vite";
import { FieldLabel } from "./FieldLabel";
import { MapPinIcon } from "../../icons/MapPinIcon";
import { CalendarIcon } from "../../icons/CalendarIcon";
import { ClockIcon } from "../../icons/ClockIcon";
import { CoinsIcon } from "../../icons/CoinsIcon";
import { CarIcon } from "../../icons/CarIcon";

const meta: Meta<typeof FieldLabel> = {
    title: "Components/FieldLabel",
    component: FieldLabel,
};

export default meta;

type Story = StoryObj<typeof FieldLabel>;

export const Pickup: Story = {
    args: {
        label: "Pickup location",
        icon: <MapPinIcon />,
    },
};

export const Date: Story = {
    args: {
        label: "Date",
        icon: <CalendarIcon />,
    },
};

export const Time: Story = {
    args: {
        label: "Time",
        icon: <ClockIcon />,
    },
};

export const Price: Story = {
    args: {
        label: "Price per seat",
        icon: <CoinsIcon />,
    },
};

export const Car: Story = {
    args: {
        label: "Car model",
        icon: <CarIcon />,
    },
};

export const WithoutIcon: Story = {
    args: {
        label: "Available seats",
    },
};

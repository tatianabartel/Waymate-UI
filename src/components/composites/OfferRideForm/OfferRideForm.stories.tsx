import type { Meta, StoryObj } from "@storybook/react-vite";
import { OfferRideForm } from "./OfferRideForm";

const meta: Meta<typeof OfferRideForm> = {
    title: "Components/OfferRideForm",
    component: OfferRideForm,
};

export default meta;

type Story = StoryObj<typeof OfferRideForm>;

export const Default: Story = {
    args: {},
};

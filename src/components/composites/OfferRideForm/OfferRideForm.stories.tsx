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

export const WithCarModelSelects: Story = {
    args: {
        carMode: "manual",
        manualBrand: "Škoda",
        manualModel: "Fabia",
        manualPlate: "BA-123AB",
        manualBrandOptions: ["Škoda", "Volkswagen", "Audi"],
        manualModelOptions: ["Fabia", "Octavia", "Superb"],
        labels: {
            selectCarBrand: "Select brand",
            selectCarModel: "Select model",
        },
    },
};

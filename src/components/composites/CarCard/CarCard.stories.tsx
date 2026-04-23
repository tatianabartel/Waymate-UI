import type { Meta, StoryObj } from "@storybook/react-vite";
import { CarCard } from "./CarCard";

const meta: Meta<typeof CarCard> = {
    title: "Components/CarCard",
    component: CarCard,
};

export default meta;

type Story = StoryObj<typeof CarCard>;

export const Default: Story = {
    args: {
        model: "Skoda Fabia",
    },
};

export const SecondCar: Story = {
    args: {
        model: "Toyota Corolla",
    },
};

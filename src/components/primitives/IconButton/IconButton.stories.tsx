import type { Meta, StoryObj } from "@storybook/react-vite";
import { IconButton } from "./IconButton";
import { MoonIcon } from "../../icons/MoonIcon";
import { SunIcon } from "../../icons/SunIcon";

const meta: Meta<typeof IconButton> = {
    title: "Components/IconButton",
    component: IconButton,
};

export default meta;

type Story = StoryObj<typeof IconButton>;

export const Sun: Story = {
    args: {
        ariaLabel: "Light mode",
        icon: <SunIcon />,
        variant: "sun",
    },
};

export const Moon: Story = {
    args: {
        ariaLabel: "Dark mode",
        icon: <MoonIcon />,
        variant: "moon",
    },
};

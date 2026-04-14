import type { Meta, StoryObj } from "@storybook/react-vite";
import { TextLink } from "./TextLink";

const meta: Meta<typeof TextLink> = {
    title: "Components/TextLink",
    component: TextLink,
};

export default meta;

type Story = StoryObj<typeof TextLink>;

export const Default: Story = {
    args: {
        children: "Create account",
        href: "#",
    },
};

export const AsButton: Story = {
    args: {
        children: "Forgot password?",
        onClick: () => alert("Clicked"),
    },
};

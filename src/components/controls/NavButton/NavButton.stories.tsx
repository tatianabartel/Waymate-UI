import type { Meta, StoryObj } from "@storybook/react-vite";
import { NavButton } from "./NavButton";
import { Plus, MessageCircle } from "lucide-react";

const meta: Meta<typeof NavButton> = {
    title: "Components/NavButton",
    component: NavButton,
};

export default meta;

type Story = StoryObj<typeof NavButton>;

export const Default: Story = {
    args: {
        children: "My rides",
    },
};

export const WithIcon: Story = {
    args: {
        children: "Offer ride",
        icon: <Plus />,
    },
};

export const Active: Story = {
    args: {
        children: "Chat",
        icon: <MessageCircle />,
        active: true,
    },
};

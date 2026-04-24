import type { Meta, StoryObj } from "@storybook/react-vite";
import { ConversationListItem } from "./ConversationListItem";

const meta: Meta<typeof ConversationListItem> = {
    title: "Components/ConversationListItem",
    component: ConversationListItem,
};

export default meta;

type Story = StoryObj<typeof ConversationListItem>;

export const Default: Story = {
    args: {
        name: "Sarah Johnson",
        lastMessage: "See you at the pickup point!",
    },
};

export const Active: Story = {
    args: {
        name: "Sarah Johnson",
        lastMessage: "See you at the pickup point!",
        active: true,
    },
};

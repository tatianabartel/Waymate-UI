import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { ConversationSidebar } from "./ConversationSidebar";

const meta: Meta<typeof ConversationSidebar> = {
    title: "Components/ConversationSidebar",
    component: ConversationSidebar,
};

export default meta;

type Story = StoryObj<typeof ConversationSidebar>;

const mockConversations = [
    {
        id: "1",
        name: "Sarah Johnson",
        lastMessage: "See you at the pickup point!",
    },
    {
        id: "2",
        name: "Mike Chen",
        lastMessage: "Thanks for booking.",
    },
    {
        id: "3",
        name: "Emma Wilson",
        lastMessage: "What time works for you?",
    },
];

export const Default: Story = {
    render: () => {
        const [activeId, setActiveId] = useState("1");

        return (
            <ConversationSidebar
                conversations={mockConversations}
                activeConversationId={activeId}
                onConversationClick={setActiveId}
            />
        );
    },
};

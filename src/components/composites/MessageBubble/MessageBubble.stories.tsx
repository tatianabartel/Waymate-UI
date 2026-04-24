import type { Meta, StoryObj } from "@storybook/react-vite";
import { MessageBubble } from "./MessageBubble";

const meta: Meta<typeof MessageBubble> = {
    title: "Components/MessageBubble",
    component: MessageBubble,
};

export default meta;

type Story = StoryObj<typeof MessageBubble>;

export const Incoming: Story = {
    args: {
        message: "Hello, are we still meeting at 5 PM?",
        time: "14:32",
        variant: "incoming",
    },
};

export const Outgoing: Story = {
    args: {
        message: "Yes, that works for me. See you there!",
        time: "14:33",
        variant: "outgoing",
    },
};

export const LongMessage: Story = {
    args: {
        message:
            "Thanks for the update. I will arrive a little earlier and wait near the main entrance so we can find each other more easily.",
        time: "14:35",
        variant: "incoming",
    },
};

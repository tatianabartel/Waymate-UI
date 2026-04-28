import type { Meta, StoryObj } from "@storybook/react-vite";
import { MessageComposer } from "./MessageComposer";

const meta: Meta<typeof MessageComposer> = {
    title: "Components/MessageComposer",
    component: MessageComposer,
};

export default meta;

type Story = StoryObj<typeof MessageComposer>;

export const Default: Story = {
    args: {
        placeholder: "Write a message",
    },
};

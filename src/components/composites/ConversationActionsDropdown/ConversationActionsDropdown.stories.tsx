import type { Meta, StoryObj } from "@storybook/react-vite";
import { ConversationActionsDropdown } from "./ConversationActionsDropdown";

const meta: Meta<typeof ConversationActionsDropdown> = {
    title: "Components/ConversationActionsDropdown",
    component: ConversationActionsDropdown,
};

export default meta;

type Story = StoryObj<typeof ConversationActionsDropdown>;

export const Default: Story = {
    args: {},
};

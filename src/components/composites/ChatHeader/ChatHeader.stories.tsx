import type { Meta, StoryObj } from "@storybook/react-vite";
import { ChatHeader } from "./ChatHeader";

const meta: Meta<typeof ChatHeader> = {
    title: "Components/ChatHeader",
    component: ChatHeader,
};

export default meta;

type Story = StoryObj<typeof ChatHeader>;

export const Default: Story = {
    args: {
        name: "Sarah Johnson",
    },
};

export const WithImage: Story = {
    args: {
        name: "Sarah Johnson",
        avatarSrc: "https://i.pravatar.cc/100?img=5",
    },
};

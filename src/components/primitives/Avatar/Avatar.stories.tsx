import type { Meta, StoryObj } from "@storybook/react-vite";
import { Avatar } from "./Avatar";

const meta: Meta<typeof Avatar> = {
    title: "Components/Avatar",
    component: Avatar,
};

export default meta;

type Story = StoryObj<typeof Avatar>;

export const Initials: Story = {
    args: {
        name: "Bob Smith",
    },
};

export const SingleName: Story = {
    args: {
        name: "Alice",
    },
};

export const Large: Story = {
    args: {
        name: "Carol Davis",
        size: "lg",
    },
};

export const WithImage: Story = {
    args: {
        name: "John Doe",
        src: "https://i.pravatar.cc/100",
    },
};

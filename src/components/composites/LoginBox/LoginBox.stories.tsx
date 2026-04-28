import type { Meta, StoryObj } from "@storybook/react-vite";
import { LoginBox } from "./LoginBox";

const meta: Meta<typeof LoginBox> = {
    title: "Components/LoginBox",
    component: LoginBox,
};

export default meta;

type Story = StoryObj<typeof LoginBox>;

export const Default: Story = {};

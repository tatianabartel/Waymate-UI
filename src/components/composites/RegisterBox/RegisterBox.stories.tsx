import type { Meta, StoryObj } from "@storybook/react-vite";
import { RegisterBox } from "./RegisterBox";

const meta: Meta<typeof RegisterBox> = {
    title: "Components/RegisterBox",
    component: RegisterBox,
};

export default meta;

type Story = StoryObj<typeof RegisterBox>;

export const Default: Story = {};

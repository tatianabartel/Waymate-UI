import type { Meta, StoryObj } from "@storybook/react-vite";
import { Input } from "./Input";
import { LockIcon } from "../../icons/LockIcon";
import { MailIcon } from "../../icons/MailIcon";

const meta = {
    title: "Components/Input",
    component: Input,
} satisfies Meta<typeof Input>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Email: Story = {
    render: (args) => (
        <Input
            {...args}
            leftIcon={<MailIcon />}
        />
    ),
    args: {
        label: "Email",
        type: "email",
        placeholder: "Enter your email",
    },
};

export const Password: Story = {
    render: (args) => (
        <Input
            {...args}
            leftIcon={<LockIcon />}
        />
    ),
    args: {
        label: "Password",
        type: "password",
        placeholder: "Enter your password",
    },
};

export const Disabled: Story = {
    render: (args) => (
        <Input
            {...args}
            leftIcon={<MailIcon />}
        />
    ),
    args: {
        label: "Email",
        type: "email",
        placeholder: "Enter your email",
        disabled: true,
    },
};

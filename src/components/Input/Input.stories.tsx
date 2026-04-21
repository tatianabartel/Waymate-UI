import type { Meta, StoryObj } from "@storybook/react-vite";
import { Input } from "./Input";
import { LockIcon } from "../icons/LockIcon";
import { MailIcon } from "../icons/MailIcon";

const meta: Meta<typeof Input> = {
    title: "Components/Input",
    component: Input,
};

export default meta;

type Story = StoryObj<typeof Input>;

export const Email: Story = {
<<<<<<< Updated upstream
    args: {
        label: "Email",
        type: "email",
        placeholder: "Enter your email",
        leftIcon: <MailIcon />, // alebo MailIcon
    },
=======
  args: {
    label: "Email",
    type: "email",
    placeholder: "Enter your email",
    leftIcon: <MailIcon />,
  },
>>>>>>> Stashed changes
};

export const Password: Story = {
    args: {
        label: "Password",
        type: "password",
        placeholder: "Enter your password",
        leftIcon: <LockIcon />,
    },
};

export const Disabled: Story = {
    args: {
        label: "Email",
        type: "email",
        placeholder: "Enter your email",
        disabled: true,
        leftIcon: <MailIcon />,
    },
};

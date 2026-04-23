import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "./Button";
import { GoogleIcon } from "../../icons/GoogleIcon";

const meta: Meta<typeof Button> = {
    title: "Components/Button",
    component: Button,
};

export default meta;

type Story = StoryObj<typeof Button>;

export const Primary: Story = {
    args: {
        children: "Login",
        variant: "primary",
        fullWidth: true,
    },
};

export const Google: Story = {
    args: {
        variant: "secondary",
        fullWidth: true,
        children: (
            <>
                Login with Google
                <GoogleIcon />
            </>
        ),
    },
};

export const Ghost: Story = {
    args: {
        children: "Forgot password?",
        variant: "ghost",
    },
};

export const Disabled: Story = {
    args: {
        children: "Login",
        variant: "primary",
        fullWidth: true,
        disabled: true,
    },
};

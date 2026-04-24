import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { RoleSwitcher } from "./RoleSwitcher";
import type { Role } from "./RoleSwitcher";

const meta: Meta<typeof RoleSwitcher> = {
    title: "Components/RoleSwitcher",
    component: RoleSwitcher,
};

export default meta;

type Story = StoryObj<typeof RoleSwitcher>;

export const Default: Story = {
    render: () => {
        const [value, setValue] = useState<Role>("driver");

        return (
            <RoleSwitcher
                value={value}
                onChange={setValue}
            />
        );
    },
};

export const PassengerActive: Story = {
    render: () => {
        const [value, setValue] = useState<Role>("passenger");

        return (
            <RoleSwitcher
                value={value}
                onChange={setValue}
            />
        );
    },
};

import type { Meta, StoryObj } from "@storybook/react-vite";
import { ProfileDropdown } from "./ProfileDropdown";

const meta: Meta<typeof ProfileDropdown> = {
    title: "Components/ProfileDropdown",
    component: ProfileDropdown,
};

export default meta;

type Story = StoryObj<typeof ProfileDropdown>;

export const Default: Story = {
    args: {
        name: "Tomáš Olbert",
        email: "najviacpracujuci@gmail.com",
    },
};

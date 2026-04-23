import type { Meta, StoryObj } from "@storybook/react-vite";
import { SectionHeader } from "./SectionHeader";
import { Button } from "../Button";

const meta: Meta<typeof SectionHeader> = {
    title: "Components/SectionHeader",
    component: SectionHeader,
};

export default meta;

type Story = StoryObj<typeof SectionHeader>;

export const Default: Story = {
    args: {
        title: "My Upcoming Rides",
    },
};

export const WithAction: Story = {
    render: () => (
        <SectionHeader
            title="My cars"
            action={<Button>Add car</Button>}
        />
    ),
};

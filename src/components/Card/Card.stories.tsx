import type { Meta, StoryObj } from "@storybook/react-vite";
import { Card } from "./Card";

const meta: Meta<typeof Card> = {
    title: "Components/Card",
    component: Card,
};

export default meta;

type Story = StoryObj<typeof Card>;

export const Default: Story = {
    render: () => (
        <Card>
            <h2>Login to your account</h2>
            <p>This is a simple card example.</p>
        </Card>
    ),
};

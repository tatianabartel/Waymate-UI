import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { RateDriverModal } from "./RateDriverModal";
import { Button } from "../../primitives/Button";

const meta: Meta<typeof RateDriverModal> = {
    title: "Components/Composites/RateDriverModal",
    component: RateDriverModal,
};

export default meta;

type Story = StoryObj<typeof RateDriverModal>;

function DemoModal(args: React.ComponentProps<typeof RateDriverModal>) {
    const [open, setOpen] = useState(false);

    return (
        <div style={{ padding: "40px" }}>
            <Button onClick={() => setOpen(true)}>Open modal</Button>

            <RateDriverModal
                {...args}
                open={open}
                onOpenChange={setOpen}
                onSubmit={(data) => {
                    console.log("Submitted rating:", data);
                    setOpen(false);
                }}
            />
        </div>
    );
}

export const Default: Story = {
    render: (args) => <DemoModal {...args} />,
    args: {
        driverName: "Sarah Johnson",
        initialRating: 4,
        initialReview: "",
        submitLabel: "Submit rating",
        placeholder: "Write a review...",
        isSubmitting: false,
    },
};

export const Empty: Story = {
    render: (args) => <DemoModal {...args} />,
    args: {
        driverName: "Mike Chen",
        initialRating: 0,
        initialReview: "",
    },
};

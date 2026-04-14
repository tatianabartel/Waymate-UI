import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { SegmentedControl } from "./SegmentedControl";

const meta: Meta<typeof SegmentedControl> = {
    title: "Components/SegmentedControl",
    component: SegmentedControl,
};

export default meta;

type Story = StoryObj<typeof SegmentedControl>;

export const Default: Story = {
    render: () => {
        const [value, setValue] = useState("monthly");

        return (
            <SegmentedControl
                value={value}
                onChange={setValue}
                options={[
                    { label: "Monthly", value: "monthly" },
                    { label: "Yearly", value: "yearly" },
                ]}
            />
        );
    },
};

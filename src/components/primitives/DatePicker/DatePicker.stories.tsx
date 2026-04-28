import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { DatePicker } from "./DatePicker";

const meta: Meta<typeof DatePicker> = {
    title: "Primitives/DatePicker",
    component: DatePicker,
    parameters: { layout: "padded" },
};

export default meta;
type Story = StoryObj<typeof DatePicker>;

export const Default: Story = {
    render: () => {
        const [date, setDate] = useState<Date | undefined>();
        return (
            <DatePicker
                placeholder="dd.mm.rr"
                value={date}
                onChange={setDate}
            />
        );
    },
};

export const WithLabel: Story = {
    render: () => {
        const [date, setDate] = useState<Date | undefined>();
        return (
            <DatePicker
                label="Date of travel"
                placeholder="dd.mm.rr"
                value={date}
                onChange={setDate}
            />
        );
    },
};

export const Disabled: Story = {
    args: {
        placeholder: "dd.mm.rr",
        disabled: true,
    },
};

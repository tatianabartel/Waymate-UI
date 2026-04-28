import type { Meta, StoryObj } from "@storybook/react";
import { StatCard } from "./StatCard";
import { UserIcon } from "../../icons/UserIcon";
import { StarIcon } from "../../icons/StarIcon";

const meta: Meta<typeof StatCard> = {
    title: "Composites/StatCard",
    component: StatCard,
    parameters: { layout: "padded" },
};

export default meta;
type Story = StoryObj<typeof StatCard>;

export const Drivers: Story = {
    args: {
        icon: (
            <div
                style={{
                    background: "#dcfce7",
                    borderRadius: "0.75rem",
                    width: "3rem",
                    height: "3rem",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                }}
            >
                <UserIcon />
            </div>
        ),
        value: "12 500+",
        label: "drivers",
    },
};

export const Satisfaction: Story = {
    args: {
        icon: (
            <div
                style={{
                    background: "#fef9c3",
                    borderRadius: "0.75rem",
                    width: "3rem",
                    height: "3rem",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                }}
            >
                <StarIcon />
            </div>
        ),
        value: "4.9/5.0",
        label: "satisfaction",
    },
};

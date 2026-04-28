import type { Meta, StoryObj } from "@storybook/react";
import { FeatureCard } from "./FeatureCard";
import { StarIcon } from "../../icons/StarIcon";

const meta: Meta<typeof FeatureCard> = {
    title: "Composites/FeatureCard",
    component: FeatureCard,
    parameters: { layout: "padded" },
};

export default meta;
type Story = StoryObj<typeof FeatureCard>;

export const VerifiedDrivers: Story = {
    args: {
        icon: (
            <div
                style={{
                    background: "#dcfce7",
                    borderRadius: "0.75rem",
                    width: "2.75rem",
                    height: "2.75rem",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                }}
            >
                <StarIcon />
            </div>
        ),
        title: "Verified drivers",
        description:
            "Driver profiles are verified so you know who you ride with.",
    },
};

export const FairPricing: Story = {
    args: {
        icon: (
            <div
                style={{
                    background: "#fef9c3",
                    borderRadius: "0.75rem",
                    width: "2.75rem",
                    height: "2.75rem",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                }}
            >
                <StarIcon />
            </div>
        ),
        title: "Fair pricing",
        description: "No hidden fees. The price you see is the price you pay.",
    },
};

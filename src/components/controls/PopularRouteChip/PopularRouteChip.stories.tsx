import type { Meta, StoryObj } from "@storybook/react";
import { PopularRouteChip } from "./PopularRouteChip";

const meta: Meta<typeof PopularRouteChip> = {
    title: "Controls/PopularRouteChip",
    component: PopularRouteChip,
    parameters: { layout: "centered" },
};

export default meta;
type Story = StoryObj<typeof PopularRouteChip>;

export const Default: Story = {
    args: {
        from: "Praha",
        to: "Brno",
        count: 42,
        onClick: () => {},
    },
};

export const LongRoute: Story = {
    args: {
        from: "Bratislava",
        to: "Košice",
        count: 15,
        onClick: () => {},
    },
};

export const AllRoutes: Story = {
    render: () => (
        <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
            <PopularRouteChip
                from="Praha"
                to="Brno"
                count={42}
            />
            <PopularRouteChip
                from="Praha"
                to="Viedeň"
                count={27}
            />
            <PopularRouteChip
                from="Brno"
                to="Martin"
                count={23}
            />
            <PopularRouteChip
                from="Bratislava"
                to="Košice"
                count={15}
            />
        </div>
    ),
};

import type { Meta, StoryObj } from "@storybook/react-vite";
import { FormSectionCard } from "./FormSectionCard";
import { FieldLabel } from "../../primitives/FieldLabel";
import { Input } from "../../primitives/Input";
import { MapPinIcon } from "../../icons/MapPinIcon";

const meta: Meta<typeof FormSectionCard> = {
    title: "Components/FormSectionCard",
    component: FormSectionCard,
};

export default meta;

type Story = StoryObj<typeof FormSectionCard>;

export const Default: Story = {
    render: () => (
        <FormSectionCard title="Route">
            <FieldLabel
                label="Pickup location"
                icon={<MapPinIcon />}
            />
            <Input placeholder="Enter pickup location" />

            <FieldLabel
                label="Dropoff location"
                icon={<MapPinIcon />}
            />
            <Input placeholder="Enter destination" />
        </FormSectionCard>
    ),
};

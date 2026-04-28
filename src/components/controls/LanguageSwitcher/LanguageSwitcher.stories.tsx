import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { LanguageSwitcher } from "./LanguageSwitcher";

const meta: Meta<typeof LanguageSwitcher> = {
    title: "Components/LanguageSwitcher",
    component: LanguageSwitcher,
};

export default meta;

type Story = StoryObj<typeof LanguageSwitcher>;

export const Default: Story = {
    render: () => {
        const [value, setValue] = useState<"en" | "sk" | "cz">("en");

        return (
            <LanguageSwitcher
                value={value}
                onChange={setValue}
            />
        );
    },
};

import type { Meta, StoryObj } from "@storybook/react-vite";
import { ProfileHeroCard } from "./ProfileHeroCard";

const meta: Meta<typeof ProfileHeroCard> = {
    title: "Components/ProfileHeroCard",
    component: ProfileHeroCard,
};

export default meta;

type Story = StoryObj<typeof ProfileHeroCard>;

export const Default: Story = {
    args: {
        name: "Tomáš Olbert",
        email: "najviacpracujuci@gmail.com",
        rating: "4.9",
        memberSince: "2026",
    },
};

export const WithImage: Story = {
    args: {
        name: "Tomáš Olbert",
        email: "najviacpracujuci@gmail.com",
        rating: "4.9",
        memberSince: "2026",
        avatarSrc: "https://i.pravatar.cc/120?img=12",
    },
};

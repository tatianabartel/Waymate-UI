import type { Meta, StoryObj } from "@storybook/react-vite";
import { RatingCard } from "./RatingCard";

const meta: Meta<typeof RatingCard> = {
  title: "Components/RatingCard",
  component: RatingCard,
};

export default meta;

type Story = StoryObj<typeof RatingCard>;

export const Default: Story = {
  args: {
    reviewerName: "Bob",
    route: "Bratislava → Košice",
    review:
      "Very pleasant ride, excellent communication, and everything went smoothly. I would definitely ride again.",
    rating: 4,
  },
};

export const FiveStars: Story = {
  args: {
    reviewerName: "Alice",
    route: "Nitra → Žilina",
    review:
      "Amazing experience. Friendly driver, clean car, and perfect timing.",
    rating: 5,
  },
};

export const WithImage: Story = {
  args: {
    reviewerName: "Carol Davis",
    route: "Trnava → Banská Bystrica",
    review:
      "Everything was great. Safe driving and good communication throughout the trip.",
    rating: 5,
    avatarSrc: "https://i.pravatar.cc/100?img=12",
  },
};

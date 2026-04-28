import type { Meta, StoryObj } from "@storybook/react";
import { SearchBox } from "./SearchBox";

const MOCK_CITIES = [
    "Praha",
    "Brno",
    "Bratislava",
    "Martin",
    "Žilina",
    "Košice",
    "Banská Bystrica",
    "Nitra",
    "Trnava",
    "Prešov",
];

async function mockSearchCities(query: string): Promise<string[]> {
    await new Promise((r) => setTimeout(r, 100));
    return MOCK_CITIES.filter((city) =>
        city.toLowerCase().startsWith(query.toLowerCase())
    );
}

const meta: Meta<typeof SearchBox> = {
    title: "Composites/SearchBox",
    component: SearchBox,
    parameters: { layout: "centered" },
};

export default meta;
type Story = StoryObj<typeof SearchBox>;

export const Default: Story = {
    args: {
        onSearchCities: mockSearchCities,
        onSearch: (from, to, date) => console.log({ from, to, date }),
    },
};

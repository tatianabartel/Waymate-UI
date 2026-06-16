import type { Meta, StoryObj } from "@storybook/react";
import { SearchBox, type SearchBoxCityOption } from "./SearchBox";

const MOCK_CITIES: SearchBoxCityOption[] = [
    {
        id: "praha",
        name: "Praha (CZ)",
        lat: 50.0755,
        lng: 14.4378,
        city: "Praha",
        countryCode: "CZ",
    },
    {
        id: "brno",
        name: "Brno (CZ)",
        lat: 49.1951,
        lng: 16.6068,
        city: "Brno",
        countryCode: "CZ",
    },
    {
        id: "bratislava",
        name: "Bratislava (SK)",
        lat: 48.1486,
        lng: 17.1077,
        city: "Bratislava",
        countryCode: "SK",
    },
    {
        id: "martin",
        name: "Martin (SK)",
        lat: 49.0651,
        lng: 18.9219,
        city: "Martin",
        countryCode: "SK",
    },
    {
        id: "zilina",
        name: "Žilina (SK)",
        lat: 49.2231,
        lng: 18.7394,
        city: "Žilina",
        countryCode: "SK",
    },
    {
        id: "kosice",
        name: "Košice (SK)",
        lat: 48.7164,
        lng: 21.2611,
        city: "Košice",
        countryCode: "SK",
    },
    {
        id: "banska-bystrica",
        name: "Banská Bystrica (SK)",
        lat: 48.7395,
        lng: 19.1535,
        city: "Banská Bystrica",
        countryCode: "SK",
    },
    {
        id: "nitra",
        name: "Nitra (SK)",
        lat: 48.3061,
        lng: 18.0764,
        city: "Nitra",
        countryCode: "SK",
    },
    {
        id: "trnava",
        name: "Trnava (SK)",
        lat: 48.3709,
        lng: 17.5886,
        city: "Trnava",
        countryCode: "SK",
    },
    {
        id: "presov",
        name: "Prešov (SK)",
        lat: 49.0014,
        lng: 21.2393,
        city: "Prešov",
        countryCode: "SK",
    },
];

async function mockSearchCities(query: string): Promise<SearchBoxCityOption[]> {
    await new Promise((r) => setTimeout(r, 100));
    return MOCK_CITIES.filter((option) =>
        option.name.toLowerCase().startsWith(query.toLowerCase())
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
        onSearch: (from, to, date, seats) =>
            console.log({ from, to, date, seats }),
    },
};

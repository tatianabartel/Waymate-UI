import { useEffect, useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { AuthNavbar } from "./AuthNavbar";
import type { Language } from "../../controls/LanguageSwitcher";

const meta: Meta<typeof AuthNavbar> = {
    title: "Components/AuthNavbar",
    component: AuthNavbar,
};

export default meta;

type Story = StoryObj<typeof AuthNavbar>;

export const Light: Story = {
    render: () => {
        const [language, setLanguage] = useState<Language>("en");
        const [theme, setTheme] = useState<"light" | "dark">("light");

        useEffect(() => {
            document.documentElement.setAttribute("data-theme", theme);
            return () => {
                document.documentElement.setAttribute("data-theme", "light");
            };
        }, [theme]);

        return (
            <AuthNavbar
                language={language}
                onLanguageChange={setLanguage}
                theme={theme}
                onThemeToggle={() =>
                    setTheme((current) =>
                        current === "light" ? "dark" : "light"
                    )
                }
            />
        );
    },
};

export const Dark: Story = {
    render: () => {
        const [language, setLanguage] = useState<Language>("en");
        const [theme, setTheme] = useState<"light" | "dark">("dark");

        useEffect(() => {
            document.documentElement.setAttribute("data-theme", theme);
            return () => {
                document.documentElement.setAttribute("data-theme", "light");
            };
        }, [theme]);

        return (
            <AuthNavbar
                language={language}
                onLanguageChange={setLanguage}
                theme={theme}
                onThemeToggle={() =>
                    setTheme((current) =>
                        current === "light" ? "dark" : "light"
                    )
                }
            />
        );
    },
};

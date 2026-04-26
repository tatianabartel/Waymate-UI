import { useEffect, useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { AdminNavbar } from "./AdminNavbar";
import type { Language } from "../../controls/LanguageSwitcher";
import type { AdminNavbarTab } from "./AdminNavbar";

const meta: Meta<typeof AdminNavbar> = {
    title: "Components/AdminNavbar",
    component: AdminNavbar,
};

export default meta;

type Story = StoryObj<typeof AdminNavbar>;

export const Light: Story = {
    render: () => {
        const [language, setLanguage] = useState<Language>("en");
        const [theme, setTheme] = useState<"light" | "dark">("light");
        const [activeTab, setActiveTab] = useState<AdminNavbarTab>("dashboard");

        useEffect(() => {
            document.documentElement.setAttribute("data-theme", theme);
            return () => {
                document.documentElement.setAttribute("data-theme", "light");
            };
        }, [theme]);

        return (
            <AdminNavbar
                activeTab={activeTab}
                language={language}
                onLanguageChange={setLanguage}
                theme={theme}
                onThemeToggle={() =>
                    setTheme((c) => (c === "light" ? "dark" : "light"))
                }
                userName="Jana Nováková"
                userEmail="jana.novakova@waymate.com"
                onDashboardClick={() => setActiveTab("dashboard")}
                onRidesClick={() => setActiveTab("rides")}
                onUsersClick={() => setActiveTab("users")}
                onReportsClick={() => setActiveTab("reports")}
            />
        );
    },
};

export const Dark: Story = {
    render: () => {
        const [language, setLanguage] = useState<Language>("en");
        const [theme, setTheme] = useState<"light" | "dark">("dark");
        const [activeTab, setActiveTab] = useState<AdminNavbarTab>("users");

        useEffect(() => {
            document.documentElement.setAttribute("data-theme", theme);
            return () => {
                document.documentElement.setAttribute("data-theme", "light");
            };
        }, [theme]);

        return (
            <AdminNavbar
                activeTab={activeTab}
                language={language}
                onLanguageChange={setLanguage}
                theme={theme}
                onThemeToggle={() =>
                    setTheme((c) => (c === "light" ? "dark" : "light"))
                }
                userName="Jana Nováková"
                userEmail="jana.novakova@waymate.com"
                onDashboardClick={() => setActiveTab("dashboard")}
                onRidesClick={() => setActiveTab("rides")}
                onUsersClick={() => setActiveTab("users")}
                onReportsClick={() => setActiveTab("reports")}
            />
        );
    },
};

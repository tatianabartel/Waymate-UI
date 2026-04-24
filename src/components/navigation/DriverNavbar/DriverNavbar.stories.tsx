import { useEffect, useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { DriverNavbar } from "./DriverNavbar";
import type { Language } from "../../controls/LanguageSwitcher";
import type { Role } from "../../controls/RoleSwitcher";

const meta: Meta<typeof DriverNavbar> = {
    title: "Components/DriverNavbar",
    component: DriverNavbar,
};

export default meta;

type Story = StoryObj<typeof DriverNavbar>;

export const Light: Story = {
    render: () => {
        const [language, setLanguage] = useState<Language>("en");
        const [role, setRole] = useState<Role>("passenger");
        const [theme, setTheme] = useState<"light" | "dark">("light");

        useEffect(() => {
            document.documentElement.setAttribute("data-theme", theme);
            return () => {
                document.documentElement.setAttribute("data-theme", "light");
            };
        }, [theme]);

        return (
            <DriverNavbar
                activeTab="my-rides"
                language={language}
                onLanguageChange={setLanguage}
                role={role}
                onRoleChange={setRole}
                theme={theme}
                onThemeToggle={() =>
                    setTheme((current) =>
                        current === "light" ? "dark" : "light"
                    )
                }
                userName="Tomáš Olbert"
                userEmail="najviacpracujuci@gmail.com"
            />
        );
    },
};

export const Dark: Story = {
    render: () => {
        const [language, setLanguage] = useState<Language>("en");
        const [role, setRole] = useState<Role>("passenger");
        const [theme, setTheme] = useState<"light" | "dark">("dark");

        useEffect(() => {
            document.documentElement.setAttribute("data-theme", theme);
            return () => {
                document.documentElement.setAttribute("data-theme", "light");
            };
        }, [theme]);

        return (
            <DriverNavbar
                activeTab="chat"
                language={language}
                onLanguageChange={setLanguage}
                role={role}
                onRoleChange={setRole}
                theme={theme}
                onThemeToggle={() =>
                    setTheme((current) =>
                        current === "light" ? "dark" : "light"
                    )
                }
                userName="Tomáš Olbert"
                userEmail="najviacpracujuci@gmail.com"
            />
        );
    },
};

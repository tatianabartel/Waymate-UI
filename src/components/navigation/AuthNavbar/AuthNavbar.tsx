import { IconButton } from "../../primitives/IconButton";
import {
    LanguageSwitcher,
    type Language,
} from "../../controls/LanguageSwitcher";
import { MoonIcon } from "../../icons/MoonIcon";
import { SunIcon } from "../../icons/SunIcon";
import logoLight from "../../../assets/logo_light_mode.png";
import logoDark from "../../../assets/logo_dark_mode.png";
import "./AuthNavbar.css";

export type AuthNavbarProps = {
    language: Language;
    onLanguageChange: (value: Language) => void;
    theme?: "light" | "dark";
    onThemeToggle?: () => void;
};

export function AuthNavbar({
    language,
    onLanguageChange,
    theme = "light",
    onThemeToggle,
}: AuthNavbarProps) {
    const logoSrc = theme === "dark" ? logoDark : logoLight;
    const themeIcon = theme === "dark" ? <SunIcon /> : <MoonIcon />;
    const themeLabel =
        theme === "dark" ? "Switch to light mode" : "Switch to dark mode";

    return (
        <header className="auth-navbar">
            <div className="auth-navbar__inner">
                <img
                    src={logoSrc}
                    alt="WayMate logo"
                    className="auth-navbar__logo"
                />

                <div className="auth-navbar__actions">
                    <LanguageSwitcher
                        value={language}
                        onChange={onLanguageChange}
                    />

                    <IconButton
                        ariaLabel={themeLabel}
                        icon={themeIcon}
                        variant="default"
                        onClick={onThemeToggle}
                    />
                </div>
            </div>
        </header>
    );
}

import { NavButton } from "../../controls/NavButton";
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

export type AuthNavbarLabels = {
    login?: string;
    register?: string;
};

export type AuthNavbarProps = {
    language: Language;
    onLanguageChange: (value: Language) => void;
    theme?: "light" | "dark";
    onThemeToggle?: () => void;
    onLogin?: () => void;
    onRegister?: () => void;
    onLogoClick?: () => void;
    labels?: AuthNavbarLabels;
};

export function AuthNavbar({
    language,
    onLanguageChange,
    theme = "light",
    onThemeToggle,
    onLogin,
    onRegister,
    onLogoClick,
    labels,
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
                    onClick={onLogoClick}
                    style={{ cursor: onLogoClick ? "pointer" : "default" }}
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

                    {(onLogin !== undefined || onRegister !== undefined) && (
                        <div className="auth-navbar__auth-buttons">
                            <NavButton onClick={onLogin}>{labels?.login ?? "Log in"}</NavButton>
                            <NavButton active onClick={onRegister}>{labels?.register ?? "Register"}</NavButton>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
}

import { useEffect, useRef, useState } from "react";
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
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const menuRef = useRef<HTMLDivElement>(null);

    const logoSrc = theme === "dark" ? logoDark : logoLight;
    const themeIcon = theme === "dark" ? <SunIcon /> : <MoonIcon />;
    const themeLabel =
        theme === "dark" ? "Switch to light mode" : "Switch to dark mode";
    const hasAuthButtons = onLogin !== undefined || onRegister !== undefined;

    useEffect(() => {
        function handleClickOutside(e: MouseEvent) {
            if (
                menuRef.current &&
                !menuRef.current.contains(e.target as Node)
            ) {
                setIsMobileMenuOpen(false);
            }
        }
        function handleEscape(e: KeyboardEvent) {
            if (e.key === "Escape") setIsMobileMenuOpen(false);
        }
        document.addEventListener("mousedown", handleClickOutside);
        document.addEventListener("keydown", handleEscape);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
            document.removeEventListener("keydown", handleEscape);
        };
    }, []);

    return (
        <header className="auth-navbar">
            {/* Desktop */}
            <div className="auth-navbar__inner auth-navbar__desktop">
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
                    {hasAuthButtons && (
                        <div className="auth-navbar__auth-buttons">
                            <NavButton onClick={onLogin}>
                                {labels?.login ?? "Log in"}
                            </NavButton>
                            <NavButton
                                active
                                onClick={onRegister}
                            >
                                {labels?.register ?? "Register"}
                            </NavButton>
                        </div>
                    )}
                </div>
            </div>

            {/* Mobile */}
            <div
                className="auth-navbar__mobile"
                ref={menuRef}
            >
                <div className="auth-navbar__mobile-top">
                    <img
                        src={logoSrc}
                        alt="WayMate logo"
                        className="auth-navbar__logo"
                        onClick={onLogoClick}
                        style={{ cursor: onLogoClick ? "pointer" : "default" }}
                    />
                    <button
                        type="button"
                        className="auth-navbar__hamburger"
                        onClick={() => setIsMobileMenuOpen((c) => !c)}
                        aria-label="Open menu"
                        aria-expanded={isMobileMenuOpen}
                    >
                        <span />
                        <span />
                        <span />
                    </button>
                </div>

                {isMobileMenuOpen && (
                    <div className="auth-navbar__mobile-panel">
                        <div className="auth-navbar__mobile-row">
                            <IconButton
                                ariaLabel={themeLabel}
                                icon={themeIcon}
                                variant="default"
                                onClick={onThemeToggle}
                            />
                            <LanguageSwitcher
                                value={language}
                                onChange={onLanguageChange}
                            />
                        </div>
                    </div>
                )}

                {hasAuthButtons && (
                    <div className="auth-navbar__mobile-auth-row">
                        <NavButton onClick={onLogin}>
                            {labels?.login ?? "Log in"}
                        </NavButton>
                        <NavButton
                            active
                            onClick={onRegister}
                        >
                            {labels?.register ?? "Register"}
                        </NavButton>
                    </div>
                )}
            </div>
        </header>
    );
}

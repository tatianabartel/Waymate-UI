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

    const logoImg = (
        <img
            src={logoSrc}
            alt="WayMate logo"
            className="w-24 h-auto object-contain block shrink-0"
            onClick={onLogoClick}
            style={{ cursor: onLogoClick ? "pointer" : "default" }}
        />
    );

    const hamburger = (
        <button
            type="button"
            className="bg-(--color-card) border border-(--color-border) rounded-[10px] w-10 h-10 cursor-pointer flex flex-col items-center justify-center gap-1.25 p-0 shadow-[0_1px_4px_rgba(0,0,0,0.1)] [&_span]:block [&_span]:w-4.5 [&_span]:h-0.5 [&_span]:bg-(--color-text-primary) [&_span]:rounded-sm"
            onClick={() => setIsMobileMenuOpen((c) => !c)}
            aria-label="Open menu"
            aria-expanded={isMobileMenuOpen}
        >
            <span />
            <span />
            <span />
        </button>
    );

    return (
        <header className="w-full border-b border-(--color-border) bg-(--color-bg)">
            {/* Desktop */}
            <div className="min-h-18 py-3 px-6 flex items-center justify-between max-md:hidden">
                {logoImg}
                <div className="flex items-center gap-12">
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
                        <div className="flex items-center gap-2">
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
                className="hidden max-md:flex flex-col"
                ref={menuRef}
            >
                <div className="flex items-center justify-between py-2.5 px-4">
                    {logoImg}
                    {hamburger}
                </div>

                {isMobileMenuOpen && (
                    <div className="border-t border-(--color-border) py-3 px-4 flex flex-col gap-3 bg-(--color-bg)">
                        <div className="flex items-center gap-2.5">
                            <IconButton
                                ariaLabel={themeLabel}
                                icon={themeIcon}
                                variant="default"
                                onClick={onThemeToggle}
                            />
                            <div className="shrink-0">
                                <LanguageSwitcher
                                    value={language}
                                    onChange={onLanguageChange}
                                />
                            </div>
                        </div>
                    </div>
                )}

                {hasAuthButtons && (
                    <div className="flex items-center justify-end gap-2 py-2 px-4 pb-2.5 border-t border-(--color-border)">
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

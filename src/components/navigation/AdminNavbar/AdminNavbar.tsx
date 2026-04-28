import { useEffect, useRef, useState } from "react";
import { Avatar } from "../../primitives/Avatar";
import { IconButton } from "../../primitives/IconButton";
import {
    LanguageSwitcher,
    type Language,
} from "../../controls/LanguageSwitcher";
import { NavButton } from "../../controls/NavButton";
import { AdminProfileDropdown } from "../../composites/AdminProfileDropdown";
import { MoonIcon } from "../../icons/MoonIcon";
import { SunIcon } from "../../icons/SunIcon";
import { ChevronDownIcon } from "../../icons/ChevronDownIcon";
import { ListIcon } from "../../icons/ListIcon";
import { UserIcon } from "../../icons/UserIcon";
import logoLight from "../../../assets/logo_light_mode.png";
import logoDark from "../../../assets/logo_dark_mode.png";
import "./AdminNavbar.css";

export type AdminNavbarTab = "dashboard" | "rides" | "users" | "reports";

export type AdminNavbarLabels = {
    adminRole?: string;
    dashboard?: string;
    rides?: string;
    users?: string;
    reports?: string;
    account?: string;
    settings?: string;
    logout?: string;
};

export type AdminNavbarProps = {
    activeTab?: AdminNavbarTab;
    language: Language;
    onLanguageChange: (value: Language) => void;
    theme?: "light" | "dark";
    onThemeToggle?: () => void;
    userName?: string;
    userEmail?: string;
    onLogoClick?: () => void;
    onDashboardClick?: () => void;
    onRidesClick?: () => void;
    onUsersClick?: () => void;
    onReportsClick?: () => void;
    onProfileClick?: () => void;
    onMessagesClick?: () => void;
    onRatingsClick?: () => void;
    onSettingsClick?: () => void;
    onLogoutClick?: () => void;
    labels?: AdminNavbarLabels;
};

function DashboardIcon() {
    return (
        <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <rect
                x="3"
                y="3"
                width="7"
                height="7"
            />
            <rect
                x="14"
                y="3"
                width="7"
                height="7"
            />
            <rect
                x="14"
                y="14"
                width="7"
                height="7"
            />
            <rect
                x="3"
                y="14"
                width="7"
                height="7"
            />
        </svg>
    );
}

function AlertIcon() {
    return (
        <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
            <line
                x1="12"
                y1="9"
                x2="12"
                y2="13"
            />
            <line
                x1="12"
                y1="17"
                x2="12.01"
                y2="17"
            />
        </svg>
    );
}

export function AdminNavbar({
    activeTab,
    language,
    onLanguageChange,
    theme = "light",
    onThemeToggle,
    userName = "Admin",
    userEmail = "admin@waymate.com",
    onLogoClick,
    onDashboardClick,
    onRidesClick,
    onUsersClick,
    onReportsClick,
    onProfileClick,
    onSettingsClick,
    onLogoutClick,
    labels,
}: AdminNavbarProps) {
    const [isProfileOpen, setIsProfileOpen] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [windowWidth, setWindowWidth] = useState(() =>
        typeof window !== "undefined" ? window.innerWidth : 1280
    );
    const profileRef = useRef<HTMLDivElement | null>(null);
    const mobileMenuRef = useRef<HTMLDivElement | null>(null);

    const isDesktop = windowWidth > 1024;
    const isTablet = windowWidth > 560 && windowWidth <= 1024;
    const isMobile = windowWidth <= 560;

    const logoSrc = theme === "dark" ? logoDark : logoLight;
    const themeIcon = theme === "dark" ? <SunIcon /> : <MoonIcon />;
    const themeLabel =
        theme === "dark" ? "Switch to light mode" : "Switch to dark mode";

    useEffect(() => {
        function handleResize() {
            setWindowWidth(window.innerWidth);
        }
        function handleClickOutside(e: MouseEvent) {
            if (
                profileRef.current &&
                !profileRef.current.contains(e.target as Node)
            )
                setIsProfileOpen(false);
            if (
                mobileMenuRef.current &&
                !mobileMenuRef.current.contains(e.target as Node)
            )
                setIsMobileMenuOpen(false);
        }
        function handleEscape(e: KeyboardEvent) {
            if (e.key === "Escape") {
                setIsProfileOpen(false);
                setIsMobileMenuOpen(false);
            }
        }
        window.addEventListener("resize", handleResize);
        document.addEventListener("mousedown", handleClickOutside);
        document.addEventListener("keydown", handleEscape);
        return () => {
            window.removeEventListener("resize", handleResize);
            document.removeEventListener("mousedown", handleClickOutside);
            document.removeEventListener("keydown", handleEscape);
        };
    }, []);

    function handleProfileClick() {
        onProfileClick?.();
        setIsProfileOpen(false);
    }
    function handleLogoutClick() {
        onLogoutClick?.();
        setIsProfileOpen(false);
    }

    const dropdownLabels = {
        account: labels?.account,
        settings: labels?.settings,
        logout: labels?.logout,
    };

    const logoImg = (
        <img
            src={logoSrc}
            alt="WayMate logo"
            className="admin-navbar__logo"
            onClick={onLogoClick}
            style={{ cursor: onLogoClick ? "pointer" : "default" }}
        />
    );

    const navTabs = (
        <>
            <NavButton
                icon={<DashboardIcon />}
                active={activeTab === "dashboard"}
                onClick={onDashboardClick}
            >
                {labels?.dashboard ?? "Dashboard"}
            </NavButton>
            <NavButton
                icon={<ListIcon />}
                active={activeTab === "rides"}
                onClick={onRidesClick}
            >
                {labels?.rides ?? "Rides"}
            </NavButton>
            <NavButton
                icon={<UserIcon />}
                active={activeTab === "users"}
                onClick={onUsersClick}
            >
                {labels?.users ?? "Users"}
            </NavButton>
            <NavButton
                icon={<AlertIcon />}
                active={activeTab === "reports"}
                onClick={onReportsClick}
            >
                {labels?.reports ?? "Reports"}
            </NavButton>
        </>
    );

    const profileBlock = (ref: React.RefObject<HTMLDivElement | null>) => (
        <div
            className="admin-navbar__profile"
            ref={ref}
        >
            <button
                type="button"
                className="admin-navbar__profile-trigger"
                onClick={() => setIsProfileOpen((c) => !c)}
                aria-label="Open profile"
            >
                <Avatar
                    name={userName}
                    size="sm"
                />
            </button>
            <button
                type="button"
                className="admin-navbar__profile-menu"
                onClick={() => setIsProfileOpen((c) => !c)}
                aria-label="Open profile menu"
            >
                <ChevronDownIcon />
            </button>
            {isProfileOpen && (
                <div className="admin-navbar__dropdown">
                    <AdminProfileDropdown
                        name={userName}
                        email={userEmail}
                        onAccountClick={handleProfileClick}
                        onSettingsClick={onSettingsClick}
                        onLogoutClick={handleLogoutClick}
                        labels={dropdownLabels}
                    />
                </div>
            )}
        </div>
    );

    const secondaryControls = (
        <>
            <span className="admin-navbar__role">
                {labels?.adminRole ?? "Admin"}
            </span>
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
            {profileBlock(profileRef)}
        </>
    );

    return (
        <header className="admin-navbar">
            {isDesktop && (
                <div className="admin-navbar__desktop">
                    <div className="admin-navbar__left">
                        {logoImg}
                        <nav className="admin-navbar__nav">{navTabs}</nav>
                    </div>
                    <div className="admin-navbar__right">
                        {secondaryControls}
                    </div>
                </div>
            )}

            {isTablet && (
                <div
                    className="admin-navbar__tablet"
                    ref={mobileMenuRef}
                >
                    {logoImg}
                    <nav className="admin-navbar__nav">{navTabs}</nav>
                    <button
                        type="button"
                        className="admin-navbar__hamburger"
                        onClick={() => setIsMobileMenuOpen((c) => !c)}
                    >
                        <span />
                        <span />
                        <span />
                    </button>
                    {isMobileMenuOpen && (
                        <div className="admin-navbar__tablet-panel-full">
                            <span
                                className="admin-navbar__role"
                                style={{ alignSelf: "flex-start" }}
                            >
                                {labels?.adminRole ?? "Admin"}
                            </span>
                            <div className="admin-navbar__mobile-row">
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
                                {profileBlock(profileRef)}
                            </div>
                        </div>
                    )}
                </div>
            )}

            {isMobile && (
                <div
                    className="admin-navbar__mobile"
                    ref={mobileMenuRef}
                    style={{ display: "flex", flexDirection: "column" }}
                >
                    <div className="admin-navbar__mobile-top">
                        {logoImg}
                        <button
                            type="button"
                            className="admin-navbar__hamburger"
                            onClick={() => setIsMobileMenuOpen((c) => !c)}
                        >
                            <span />
                            <span />
                            <span />
                        </button>
                    </div>
                    {isMobileMenuOpen && (
                        <div className="admin-navbar__mobile-panel">
                            <span
                                className="admin-navbar__role"
                                style={{ alignSelf: "flex-start" }}
                            >
                                {labels?.adminRole ?? "Admin"}
                            </span>
                            <div className="admin-navbar__mobile-row">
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
                                {profileBlock(profileRef)}
                            </div>
                        </div>
                    )}
                    <nav className="admin-navbar__mobile-nav">{navTabs}</nav>
                </div>
            )}
        </header>
    );
}

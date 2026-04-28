import { useEffect, useRef, useState } from "react";
import { Avatar } from "../../primitives/Avatar";
import { IconButton } from "../../primitives/IconButton";
import {
    LanguageSwitcher,
    type Language,
} from "../../controls/LanguageSwitcher";
import { NavButton } from "../../controls/NavButton";
import { ProfileDropdown } from "../../composites/ProfileDropdown";
import { RoleSwitcher, type Role } from "../../controls/RoleSwitcher";
import { MoonIcon } from "../../icons/MoonIcon";
import { SunIcon } from "../../icons/SunIcon";
import { ListIcon } from "../../icons/ListIcon";
import { MessageCircleIcon } from "../../icons/MessageCircleIcon";
import { SearchIcon } from "../../icons/SearchIcon";
import { ChevronDownIcon } from "../../icons/ChevronDownIcon";
import logoLight from "../../../assets/logo_light_mode.png";
import logoDark from "../../../assets/logo_dark_mode.png";
import "./PassengerNavbar.css";

export type PassengerNavbarTab = "find-ride" | "my-rides" | "chat";

export type PassengerNavbarLabels = {
    passenger?: string;
    driver?: string;
    findRide?: string;
    myRides?: string;
    chat?: string;
    profile?: string;
    dropdownMyRides?: string;
    messages?: string;
    ratings?: string;
    settings?: string;
    logout?: string;
};

export type PassengerNavbarProps = {
    activeTab?: PassengerNavbarTab;
    language: Language;
    onLanguageChange: (value: Language) => void;
    role: Role;
    onRoleChange: (value: Role) => void;
    theme?: "light" | "dark";
    onThemeToggle?: () => void;
    userName?: string;
    userEmail?: string;
    onLogoClick?: () => void;
    onFindRideClick?: () => void;
    onMyRidesClick?: () => void;
    onChatClick?: () => void;
    onProfileClick?: () => void;
    onMessagesClick?: () => void;
    onRatingsClick?: () => void;
    onSettingsClick?: () => void;
    onLogoutClick?: () => void;
    labels?: PassengerNavbarLabels;
};

export function PassengerNavbar({
    activeTab = "my-rides",
    language,
    onLanguageChange,
    role,
    onRoleChange,
    theme = "light",
    onThemeToggle,
    userName = "Tomáš Olbert",
    userEmail = "najviacpracujuci@gmail.com",
    onLogoClick,
    onFindRideClick,
    onMyRidesClick,
    onChatClick,
    onProfileClick,
    onMessagesClick,
    onRatingsClick,
    onSettingsClick,
    onLogoutClick,
    labels,
}: PassengerNavbarProps) {
    const [isProfileOpen, setIsProfileOpen] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [windowWidth, setWindowWidth] = useState(() =>
        typeof window !== "undefined" ? window.innerWidth : 1280
    );
    const isDesktop = windowWidth > 1024;
    const isTablet = windowWidth > 560 && windowWidth <= 1024;
    const isMobile = windowWidth <= 560;
    const profileRef = useRef<HTMLDivElement | null>(null);
    const mobileMenuRef = useRef<HTMLDivElement | null>(null);

    const logoSrc = theme === "dark" ? logoDark : logoLight;
    const themeIcon = theme === "dark" ? <SunIcon /> : <MoonIcon />;
    const themeLabel =
        theme === "dark" ? "Switch to light mode" : "Switch to dark mode";

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (
                profileRef.current &&
                !profileRef.current.contains(event.target as Node)
            ) {
                setIsProfileOpen(false);
            }
            if (
                mobileMenuRef.current &&
                !mobileMenuRef.current.contains(event.target as Node)
            ) {
                setIsMobileMenuOpen(false);
            }
        }
        function handleEscape(event: KeyboardEvent) {
            if (event.key === "Escape") {
                setIsProfileOpen(false);
                setIsMobileMenuOpen(false);
            }
        }
        function handleResize() {
            setWindowWidth(window.innerWidth);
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
    function handleMessagesClick() {
        onMessagesClick?.();
        setIsProfileOpen(false);
    }
    function handleRatingsClick() {
        onRatingsClick?.();
        setIsProfileOpen(false);
    }
    function handleSettingsClick() {
        onSettingsClick?.();
        setIsProfileOpen(false);
    }
    function handleLogoutClick() {
        onLogoutClick?.();
        setIsProfileOpen(false);
    }

    const profileDropdownLabels = {
        profile: labels?.profile,
        myRides: labels?.dropdownMyRides,
        messages: labels?.messages,
        ratings: labels?.ratings,
        settings: labels?.settings,
        logout: labels?.logout,
    };

    return (
        <header className="passenger-navbar">
            {/* Desktop layout */}
            {isDesktop && (
                <div className="passenger-navbar__desktop">
                    <div className="passenger-navbar__left">
                        <img
                            src={logoSrc}
                            alt="WayMate logo"
                            className="passenger-navbar__logo"
                            onClick={onLogoClick}
                            style={{
                                cursor: onLogoClick ? "pointer" : "default",
                            }}
                        />
                        <nav
                            className="passenger-navbar__nav"
                            aria-label="Primary navigation"
                        >
                            <NavButton
                                icon={<SearchIcon />}
                                active={activeTab === "find-ride"}
                                onClick={onFindRideClick}
                            >
                                {labels?.findRide ?? "Find ride"}
                            </NavButton>
                            <NavButton
                                icon={<ListIcon />}
                                active={activeTab === "my-rides"}
                                onClick={onMyRidesClick}
                            >
                                {labels?.myRides ?? "My rides"}
                            </NavButton>
                            <NavButton
                                icon={<MessageCircleIcon />}
                                active={activeTab === "chat"}
                                onClick={onChatClick}
                            >
                                {labels?.chat ?? "Chat"}
                            </NavButton>
                        </nav>
                    </div>
                    <div className="passenger-navbar__right">
                        <RoleSwitcher
                            value={role}
                            onChange={onRoleChange}
                            labels={{
                                passenger: labels?.passenger,
                                driver: labels?.driver,
                            }}
                        />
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
                        <div
                            className="passenger-navbar__profile"
                            ref={profileRef}
                        >
                            <button
                                type="button"
                                className="passenger-navbar__profile-trigger"
                                onClick={() => setIsProfileOpen((c) => !c)}
                                aria-label="Open profile"
                                aria-expanded={isProfileOpen}
                            >
                                <Avatar
                                    name={userName}
                                    size="sm"
                                />
                            </button>
                            <button
                                type="button"
                                className="passenger-navbar__profile-menu"
                                onClick={() => setIsProfileOpen((c) => !c)}
                                aria-label="Open profile menu"
                                aria-expanded={isProfileOpen}
                            >
                                <ChevronDownIcon />
                            </button>
                            {isProfileOpen && (
                                <div className="passenger-navbar__dropdown">
                                    <ProfileDropdown
                                        name={userName}
                                        email={userEmail}
                                        onProfileClick={handleProfileClick}
                                        onMyRidesClick={onMyRidesClick}
                                        onMessagesClick={handleMessagesClick}
                                        onRatingsClick={handleRatingsClick}
                                        onSettingsClick={handleSettingsClick}
                                        onLogoutClick={handleLogoutClick}
                                        labels={profileDropdownLabels}
                                    />
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}

            {/* Tablet layout: logo + nav tabs + hamburger */}
            {isTablet && (
                <div
                    className="passenger-navbar__tablet"
                    ref={mobileMenuRef}
                >
                    <img
                        src={logoSrc}
                        alt="WayMate logo"
                        className="passenger-navbar__logo"
                        onClick={onLogoClick}
                        style={{ cursor: onLogoClick ? "pointer" : "default" }}
                    />
                    <nav
                        className="passenger-navbar__nav"
                        aria-label="Primary navigation"
                    >
                        <NavButton
                            icon={<SearchIcon />}
                            active={activeTab === "find-ride"}
                            onClick={onFindRideClick}
                        >
                            {labels?.findRide ?? "Find ride"}
                        </NavButton>
                        <NavButton
                            icon={<ListIcon />}
                            active={activeTab === "my-rides"}
                            onClick={onMyRidesClick}
                        >
                            {labels?.myRides ?? "My rides"}
                        </NavButton>
                        <NavButton
                            icon={<MessageCircleIcon />}
                            active={activeTab === "chat"}
                            onClick={onChatClick}
                        >
                            {labels?.chat ?? "Chat"}
                        </NavButton>
                    </nav>
                    <div className="passenger-navbar__tablet-right">
                        <button
                            type="button"
                            className="passenger-navbar__hamburger"
                            onClick={() => setIsMobileMenuOpen((c) => !c)}
                            aria-label="Open menu"
                            aria-expanded={isMobileMenuOpen}
                        >
                            <span />
                            <span />
                            <span />
                        </button>
                        {isMobileMenuOpen && (
                            <div className="passenger-navbar__mobile-panel passenger-navbar__tablet-panel">
                                <RoleSwitcher
                                    value={role}
                                    onChange={onRoleChange}
                                    labels={{
                                        passenger: labels?.passenger,
                                        driver: labels?.driver,
                                    }}
                                />
                                <div className="passenger-navbar__mobile-row">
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
                                    <div
                                        className="passenger-navbar__profile"
                                        ref={profileRef}
                                    >
                                        <button
                                            type="button"
                                            className="passenger-navbar__profile-trigger"
                                            onClick={() =>
                                                setIsProfileOpen((c) => !c)
                                            }
                                            aria-label="Open profile"
                                        >
                                            <Avatar
                                                name={userName}
                                                size="sm"
                                            />
                                        </button>
                                        <button
                                            type="button"
                                            className="passenger-navbar__profile-menu"
                                            onClick={() =>
                                                setIsProfileOpen((c) => !c)
                                            }
                                            aria-label="Open profile menu"
                                        >
                                            <ChevronDownIcon />
                                        </button>
                                        {isProfileOpen && (
                                            <div className="passenger-navbar__dropdown">
                                                <ProfileDropdown
                                                    name={userName}
                                                    email={userEmail}
                                                    onProfileClick={
                                                        handleProfileClick
                                                    }
                                                    onMyRidesClick={
                                                        onMyRidesClick
                                                    }
                                                    onMessagesClick={
                                                        handleMessagesClick
                                                    }
                                                    onRatingsClick={
                                                        handleRatingsClick
                                                    }
                                                    onSettingsClick={
                                                        handleSettingsClick
                                                    }
                                                    onLogoutClick={
                                                        handleLogoutClick
                                                    }
                                                    labels={
                                                        profileDropdownLabels
                                                    }
                                                />
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            )}

            {/* Mobile layout */}
            {isMobile && (
                <div
                    className="passenger-navbar__mobile"
                    ref={mobileMenuRef}
                >
                    {/* Row 1: Logo + hamburger */}
                    <div className="passenger-navbar__mobile-top">
                        <img
                            src={logoSrc}
                            alt="WayMate logo"
                            className="passenger-navbar__logo"
                            onClick={onLogoClick}
                            style={{
                                cursor: onLogoClick ? "pointer" : "default",
                            }}
                        />
                        <button
                            type="button"
                            className="passenger-navbar__hamburger"
                            onClick={() => setIsMobileMenuOpen((c) => !c)}
                            aria-label="Open menu"
                            aria-expanded={isMobileMenuOpen}
                        >
                            <span />
                            <span />
                            <span />
                        </button>
                    </div>

                    {/* Expandable panel (full width) */}
                    {isMobileMenuOpen && (
                        <div className="passenger-navbar__mobile-panel">
                            <RoleSwitcher
                                value={role}
                                onChange={onRoleChange}
                                labels={{
                                    passenger: labels?.passenger,
                                    driver: labels?.driver,
                                }}
                            />
                            <div className="passenger-navbar__mobile-row">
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
                                <div
                                    className="passenger-navbar__profile"
                                    ref={profileRef}
                                >
                                    <button
                                        type="button"
                                        className="passenger-navbar__profile-trigger"
                                        onClick={() =>
                                            setIsProfileOpen((c) => !c)
                                        }
                                        aria-label="Open profile"
                                    >
                                        <Avatar
                                            name={userName}
                                            size="sm"
                                        />
                                    </button>
                                    <button
                                        type="button"
                                        className="passenger-navbar__profile-menu"
                                        onClick={() =>
                                            setIsProfileOpen((c) => !c)
                                        }
                                        aria-label="Open profile menu"
                                    >
                                        <ChevronDownIcon />
                                    </button>
                                    {isProfileOpen && (
                                        <div className="passenger-navbar__dropdown">
                                            <ProfileDropdown
                                                name={userName}
                                                email={userEmail}
                                                onProfileClick={
                                                    handleProfileClick
                                                }
                                                onMyRidesClick={onMyRidesClick}
                                                onMessagesClick={
                                                    handleMessagesClick
                                                }
                                                onRatingsClick={
                                                    handleRatingsClick
                                                }
                                                onSettingsClick={
                                                    handleSettingsClick
                                                }
                                                onLogoutClick={
                                                    handleLogoutClick
                                                }
                                                labels={profileDropdownLabels}
                                            />
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Row 2: Nav tabs */}
                    <nav
                        className="passenger-navbar__mobile-nav"
                        aria-label="Primary navigation"
                    >
                        <NavButton
                            icon={<SearchIcon />}
                            active={activeTab === "find-ride"}
                            onClick={onFindRideClick}
                        >
                            {labels?.findRide ?? "Find ride"}
                        </NavButton>
                        <NavButton
                            icon={<ListIcon />}
                            active={activeTab === "my-rides"}
                            onClick={onMyRidesClick}
                        >
                            {labels?.myRides ?? "My rides"}
                        </NavButton>
                        <NavButton
                            icon={<MessageCircleIcon />}
                            active={activeTab === "chat"}
                            onClick={onChatClick}
                        >
                            {labels?.chat ?? "Chat"}
                        </NavButton>
                    </nav>
                </div>
            )}
        </header>
    );
}

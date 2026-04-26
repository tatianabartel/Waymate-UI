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
import { PlusIcon } from "../../icons/PlusIcon";
import { ListIcon } from "../../icons/ListIcon";
import { MessageCircleIcon } from "../../icons/MessageCircleIcon";
import { ChevronDownIcon } from "../../icons/ChevronDownIcon";
import logoLight from "../../../assets/logo_light_mode.png";
import logoDark from "../../../assets/logo_dark_mode.png";
import "./DriverNavbar.css";

export type DriverNavbarTab =
    | "offer-ride"
    | "my-rides"
    | "ride-requests"
    | "chat";

export type DriverNavbarLabels = {
    passenger?: string;
    driver?: string;
    offerRide?: string;
    myRides?: string;
    rideRequests?: string;
    chat?: string;
    profile?: string;
    dropdownMyRides?: string;
    messages?: string;
    ratings?: string;
    settings?: string;
    logout?: string;
};

export type DriverNavbarProps = {
    activeTab?: DriverNavbarTab;
    language: Language;
    onLanguageChange: (value: Language) => void;
    role: Role;
    onRoleChange: (value: Role) => void;
    theme?: "light" | "dark";
    onThemeToggle?: () => void;
    userName?: string;
    userEmail?: string;
    onLogoClick?: () => void;
    onOfferRideClick?: () => void;
    onMyRidesClick?: () => void;
    onRideRequestsClick?: () => void;
    onChatClick?: () => void;
    onProfileClick?: () => void;
    onMessagesClick?: () => void;
    onRatingsClick?: () => void;
    onSettingsClick?: () => void;
    onLogoutClick?: () => void;
    labels?: DriverNavbarLabels;
};

export function DriverNavbar({
    activeTab,
    language,
    onLanguageChange,
    role,
    onRoleChange,
    theme = "light",
    onThemeToggle,
    userName = "Tomáš Olbert",
    userEmail = "najviacpracujuci@gmail.com",
    onLogoClick,
    onOfferRideClick,
    onMyRidesClick,
    onRideRequestsClick,
    onChatClick,
    onProfileClick,
    onMessagesClick,
    onRatingsClick,
    onSettingsClick,
    onLogoutClick,
    labels,
}: DriverNavbarProps) {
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
        function handleResize() {
            setWindowWidth(window.innerWidth);
        }
        window.addEventListener("resize", handleResize);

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

    const logoImg = (
        <img
            src={logoSrc}
            alt="WayMate logo"
            className="driver-navbar__logo"
            onClick={onLogoClick}
            style={{ cursor: onLogoClick ? "pointer" : "default" }}
        />
    );

    const profileBlock = (ref: React.RefObject<HTMLDivElement | null>) => (
        <div
            className="driver-navbar__profile"
            ref={ref}
        >
            <button
                type="button"
                className="driver-navbar__profile-trigger"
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
                className="driver-navbar__profile-menu"
                onClick={() => setIsProfileOpen((c) => !c)}
                aria-label="Open profile menu"
            >
                <ChevronDownIcon />
            </button>
            {isProfileOpen && (
                <div className="driver-navbar__dropdown">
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
    );

    return (
        <header className="driver-navbar">
            {/* Desktop */}
            {isDesktop && (
                <div className="driver-navbar__desktop">
                    <div className="driver-navbar__left">
                        {logoImg}
                        <nav
                            className="driver-navbar__nav"
                            aria-label="Primary navigation"
                        >
                            <NavButton
                                icon={<PlusIcon />}
                                active={activeTab === "offer-ride"}
                                onClick={onOfferRideClick}
                            >
                                {labels?.offerRide ?? "Offer ride"}
                            </NavButton>
                            <NavButton
                                icon={<ListIcon />}
                                active={activeTab === "my-rides"}
                                onClick={onMyRidesClick}
                            >
                                {labels?.myRides ?? "My rides"}
                            </NavButton>
                            <NavButton
                                icon={<ListIcon />}
                                active={activeTab === "ride-requests"}
                                onClick={onRideRequestsClick}
                            >
                                {labels?.rideRequests ?? "Ride requests"}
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
                    <div className="driver-navbar__right">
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
                        {profileBlock(profileRef)}
                    </div>
                </div>
            )}

            {/* Tablet: logo + nav tabs + hamburger */}
            {isTablet && (
                <div
                    className="driver-navbar__tablet"
                    ref={mobileMenuRef}
                >
                    {logoImg}
                    <nav
                        className="driver-navbar__nav"
                        aria-label="Primary navigation"
                    >
                        <NavButton
                            icon={<PlusIcon />}
                            active={activeTab === "offer-ride"}
                            onClick={onOfferRideClick}
                        >
                            {labels?.offerRide ?? "Offer ride"}
                        </NavButton>
                        <NavButton
                            icon={<ListIcon />}
                            active={activeTab === "my-rides"}
                            onClick={onMyRidesClick}
                        >
                            {labels?.myRides ?? "My rides"}
                        </NavButton>
                        <NavButton
                            icon={<ListIcon />}
                            active={activeTab === "ride-requests"}
                            onClick={onRideRequestsClick}
                        >
                            {labels?.rideRequests ?? "Ride requests"}
                        </NavButton>
                        <NavButton
                            icon={<MessageCircleIcon />}
                            active={activeTab === "chat"}
                            onClick={onChatClick}
                        >
                            {labels?.chat ?? "Chat"}
                        </NavButton>
                    </nav>
                    <div className="driver-navbar__tablet-right">
                        <button
                            type="button"
                            className="driver-navbar__hamburger"
                            onClick={() => setIsMobileMenuOpen((c) => !c)}
                            aria-label="Open menu"
                            aria-expanded={isMobileMenuOpen}
                        >
                            <span />
                            <span />
                            <span />
                        </button>
                        {isMobileMenuOpen && (
                            <div className="driver-navbar__mobile-panel driver-navbar__tablet-panel">
                                <RoleSwitcher
                                    value={role}
                                    onChange={onRoleChange}
                                    labels={{
                                        passenger: labels?.passenger,
                                        driver: labels?.driver,
                                    }}
                                />
                                <div className="driver-navbar__mobile-row">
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
                </div>
            )}

            {/* Mobile: logo + hamburger / nav tabs on row 2 */}
            {isMobile && (
                <div
                    className="driver-navbar__mobile"
                    ref={mobileMenuRef}
                >
                    <div className="driver-navbar__mobile-top">
                        {logoImg}
                        <button
                            type="button"
                            className="driver-navbar__hamburger"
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
                        <div className="driver-navbar__mobile-panel">
                            <RoleSwitcher
                                value={role}
                                onChange={onRoleChange}
                                labels={{
                                    passenger: labels?.passenger,
                                    driver: labels?.driver,
                                }}
                            />
                            <div className="driver-navbar__mobile-row">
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

                    <nav
                        className="driver-navbar__mobile-nav"
                        aria-label="Primary navigation"
                    >
                        <NavButton
                            icon={<PlusIcon />}
                            active={activeTab === "offer-ride"}
                            onClick={onOfferRideClick}
                        >
                            {labels?.offerRide ?? "Offer ride"}
                        </NavButton>
                        <NavButton
                            icon={<ListIcon />}
                            active={activeTab === "my-rides"}
                            onClick={onMyRidesClick}
                        >
                            {labels?.myRides ?? "My rides"}
                        </NavButton>
                        <NavButton
                            icon={<ListIcon />}
                            active={activeTab === "ride-requests"}
                            onClick={onRideRequestsClick}
                        >
                            {labels?.rideRequests ?? "Ride requests"}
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

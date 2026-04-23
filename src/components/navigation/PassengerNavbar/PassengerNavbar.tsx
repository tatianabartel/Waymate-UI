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
    onFindRideClick?: () => void;
    onMyRidesClick?: () => void;
    onChatClick?: () => void;
    onProfileClick?: () => void;
    onMessagesClick?: () => void;
    onRatingsClick?: () => void;
    onSettingsClick?: () => void;
    onLogoutClick?: () => void;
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
    onFindRideClick,
    onMyRidesClick,
    onChatClick,
    onProfileClick,
    onMessagesClick,
    onRatingsClick,
    onSettingsClick,
    onLogoutClick,
}: PassengerNavbarProps) {
    const [isProfileOpen, setIsProfileOpen] = useState(false);
    const profileRef = useRef<HTMLDivElement | null>(null);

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
        }

        function handleEscape(event: KeyboardEvent) {
            if (event.key === "Escape") {
                setIsProfileOpen(false);
            }
        }

        document.addEventListener("mousedown", handleClickOutside);
        document.addEventListener("keydown", handleEscape);

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
            document.removeEventListener("keydown", handleEscape);
        };
    }, []);

    function toggleProfileMenu() {
        setIsProfileOpen((current) => !current);
    }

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

    return (
        <header className="passenger-navbar">
            <div className="passenger-navbar__inner">
                <div className="passenger-navbar__left">
                    <img
                        src={logoSrc}
                        alt="WayMate logo"
                        className="passenger-navbar__logo"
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
                            Find ride
                        </NavButton>

                        <NavButton
                            icon={<ListIcon />}
                            active={activeTab === "my-rides"}
                            onClick={onMyRidesClick}
                        >
                            My rides
                        </NavButton>

                        <NavButton
                            icon={<MessageCircleIcon />}
                            active={activeTab === "chat"}
                            onClick={onChatClick}
                        >
                            Chat
                        </NavButton>
                    </nav>
                </div>

                <div className="passenger-navbar__right">
                    <RoleSwitcher
                        value={role}
                        onChange={onRoleChange}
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
                            onClick={toggleProfileMenu}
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
                            onClick={toggleProfileMenu}
                            aria-label="Open profile menu"
                            aria-expanded={isProfileOpen}
                        >
                            <ChevronDownIcon />
                        </button>

                        {isProfileOpen ? (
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
                                />
                            </div>
                        ) : null}
                    </div>
                </div>
            </div>
        </header>
    );
}

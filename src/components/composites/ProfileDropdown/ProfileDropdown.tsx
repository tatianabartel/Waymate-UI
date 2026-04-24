import type { ReactNode } from "react";
import { UserIcon } from "../../icons/UserIcon";
import { ListIcon } from "../../icons/ListIcon";
import { MessageCircleIcon } from "../../icons/MessageCircleIcon";
import { StarIcon } from "../../icons/StarIcon";
import { SettingsIcon } from "../../icons/SettingsIcon";
import { LogOutIcon } from "../../icons/LogOutIcon";
import "./ProfileDropdown.css";

type ProfileDropdownItemProps = {
    icon: ReactNode;
    label: string;
    onClick?: () => void;
    danger?: boolean;
};

function ProfileDropdownItem({
    icon,
    label,
    onClick,
    danger = false,
}: ProfileDropdownItemProps) {
    return (
        <button
            type="button"
            className={`profile-dropdown__item ${
                danger ? "profile-dropdown__item--danger" : ""
            }`}
            onClick={onClick}
        >
            <span className="profile-dropdown__item-icon">{icon}</span>
            <span className="profile-dropdown__item-label">{label}</span>
        </button>
    );
}

export type ProfileDropdownLabels = {
    profile?: string;
    myRides?: string;
    messages?: string;
    ratings?: string;
    settings?: string;
    logout?: string;
};

export type ProfileDropdownProps = {
    name: string;
    email: string;
    onProfileClick?: () => void;
    onMyRidesClick?: () => void;
    onMessagesClick?: () => void;
    onRatingsClick?: () => void;
    onSettingsClick?: () => void;
    onLogoutClick?: () => void;
    labels?: ProfileDropdownLabels;
};

export function ProfileDropdown({
    name,
    email,
    onProfileClick,
    onMyRidesClick,
    onMessagesClick,
    onRatingsClick,
    onSettingsClick,
    onLogoutClick,
    labels,
}: ProfileDropdownProps) {
    return (
        <div className="profile-dropdown">
            <div className="profile-dropdown__header">
                <p className="profile-dropdown__name">{name}</p>
                <p className="profile-dropdown__email">{email}</p>
            </div>

            <div className="profile-dropdown__menu">
                <ProfileDropdownItem
                    icon={<UserIcon />}
                    label={labels?.profile ?? "My profile"}
                    onClick={onProfileClick}
                />
                <ProfileDropdownItem
                    icon={<ListIcon />}
                    label={labels?.myRides ?? "My rides"}
                    onClick={onMyRidesClick}
                />
                <ProfileDropdownItem
                    icon={<MessageCircleIcon />}
                    label={labels?.messages ?? "Messages"}
                    onClick={onMessagesClick}
                />
                <ProfileDropdownItem
                    icon={<StarIcon />}
                    label={labels?.ratings ?? "Ratings"}
                    onClick={onRatingsClick}
                />
                <ProfileDropdownItem
                    icon={<SettingsIcon />}
                    label={labels?.settings ?? "Settings"}
                    onClick={onSettingsClick}
                />
                <ProfileDropdownItem
                    icon={<LogOutIcon />}
                    label={labels?.logout ?? "Logout"}
                    onClick={onLogoutClick}
                    danger
                />
            </div>
        </div>
    );
}

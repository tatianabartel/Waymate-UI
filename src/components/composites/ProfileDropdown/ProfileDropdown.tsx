import type { ReactNode } from "react";
import { UserIcon } from "../../icons/UserIcon";
import { ListIcon } from "../../icons/ListIcon";
import { MessageCircleIcon } from "../../icons/MessageCircleIcon";
import { StarIcon } from "../../icons/StarIcon";
import { SettingsIcon } from "../../icons/SettingsIcon";
import { LogOutIcon } from "../../icons/LogOutIcon";

type ProfileDropdownItemProps = {
    icon: ReactNode;
    label: string;
    onClick?: () => void;
    danger?: boolean;
};

const itemBase =
    "w-full min-h-14 px-4.5 border-0 border-t border-(--color-border) bg-transparent text-(--color-text-secondary) cursor-pointer text-left transition-[background,color] duration-200 flex items-center gap-3 hover:bg-(--color-bg) hover:text-(--color-text-primary) first:border-t-0";

function ProfileDropdownItem({
    icon,
    label,
    onClick,
    danger = false,
}: ProfileDropdownItemProps) {
    return (
        <button
            type="button"
            className={`${itemBase} ${danger ? "hover:text-(--color-red)" : ""}`}
            onClick={onClick}
        >
            <span className="inline-flex items-center justify-center text-inherit [&_svg]:w-5 [&_svg]:h-5">
                {icon}
            </span>
            <span className="text-[15px] leading-[22px] font-medium">
                {label}
            </span>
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
        <div className="w-80 rounded-[18px] overflow-hidden bg-(--color-card) border border-(--color-border) shadow-[0_12px_28px_rgba(16,24,40,0.16)]">
            <div className="pt-4.5 pb-3.5 px-5 border-b border-(--color-border)">
                <p className="m-0 text-base leading-6 font-bold text-(--color-text-primary)">
                    {name}
                </p>
                <p className="mt-1 m-0 text-sm leading-5 text-(--color-text-secondary)">
                    {email}
                </p>
            </div>

            <div className="flex flex-col">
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

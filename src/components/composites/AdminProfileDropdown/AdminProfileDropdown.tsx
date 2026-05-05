import { SettingsIcon } from "../../icons/SettingsIcon";
import { LogOutIcon } from "../../icons/LogOutIcon";
import "./AdminProfileDropdown.css";

export type AdminProfileDropdownLabels = {
    settings?: string;
    logout?: string;
};

export type AdminProfileDropdownProps = {
    name: string;
    email: string;
    onSettingsClick?: () => void;
    onLogoutClick?: () => void;
    labels?: AdminProfileDropdownLabels;
};

function Item({
    icon,
    label,
    onClick,
    danger = false,
}: {
    icon: React.ReactNode;
    label: string;
    onClick?: () => void;
    danger?: boolean;
}) {
    return (
        <button
            type="button"
            className={`admin-profile-dropdown__item ${danger ? "admin-profile-dropdown__item--danger" : ""}`}
            onClick={onClick}
        >
            <span className="admin-profile-dropdown__item-icon">{icon}</span>
            <span className="admin-profile-dropdown__item-label">{label}</span>
        </button>
    );
}

export function AdminProfileDropdown({
    name,
    email,
    onSettingsClick,
    onLogoutClick,
    labels,
}: AdminProfileDropdownProps) {
    return (
        <div className="admin-profile-dropdown">
            <div className="admin-profile-dropdown__header">
                <p className="admin-profile-dropdown__name">{name}</p>
                <p className="admin-profile-dropdown__email">{email}</p>
            </div>
            <div className="admin-profile-dropdown__menu">
                <Item
                    icon={<SettingsIcon />}
                    label={labels?.settings ?? "Settings"}
                    onClick={onSettingsClick}
                />
                <Item
                    icon={<LogOutIcon />}
                    label={labels?.logout ?? "Logout"}
                    onClick={onLogoutClick}
                    danger
                />
            </div>
        </div>
    );
}

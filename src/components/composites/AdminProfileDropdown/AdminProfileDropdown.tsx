import { SettingsIcon } from "../../icons/SettingsIcon";
import { LogOutIcon } from "../../icons/LogOutIcon";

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

const itemBase =
    "w-full min-h-13 px-4.5 border-0 border-t border-(--color-border) bg-transparent text-(--color-text-secondary) cursor-pointer text-left transition-[background,color] duration-200 flex items-center gap-3 hover:bg-(--color-bg) hover:text-(--color-text-primary) first:border-t-0";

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
            className={`${itemBase} ${danger ? "hover:text-(--color-red)" : ""}`}
            onClick={onClick}
        >
            <span className="inline-flex items-center text-inherit [&_svg]:w-5 [&_svg]:h-5">
                {icon}
            </span>
            <span className="text-[15px] font-medium leading-[22px]">
                {label}
            </span>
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
        <div className="bg-(--color-card) border border-(--color-border) rounded-[18px] w-70 overflow-hidden shadow-[0_12px_28px_rgba(16,24,40,0.16)]">
            <div className="pt-4.5 pb-3.5 px-5 border-b border-(--color-border)">
                <p className="m-0 text-base font-bold leading-6 text-(--color-text-primary)">
                    {name}
                </p>
                <p className="mt-1 m-0 text-sm leading-5 text-(--color-text-secondary)">
                    {email}
                </p>
            </div>
            <div className="flex flex-col">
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

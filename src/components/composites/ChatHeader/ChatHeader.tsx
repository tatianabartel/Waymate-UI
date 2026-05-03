import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import { Avatar } from "../../primitives/Avatar";
import { ConversationActionsDropdown } from "../ConversationActionsDropdown";
import { ChevronDownIcon } from "../../icons/ChevronDownIcon";
import "./ChatHeader.css";

export type ChatHeaderLabels = {
    viewProfile?: string;
    blockUser?: string;
    reportUser?: string;
};

export type ChatHeaderProps = {
    name: string;
    avatarSrc?: string;
    onViewProfileClick?: () => void;
    onBlockUserClick?: () => void;
    onReportUserClick?: () => void;
    labels?: ChatHeaderLabels;
};

export function ChatHeader({
    name,
    avatarSrc,
    onViewProfileClick,
    onBlockUserClick,
    onReportUserClick,
    labels,
}: ChatHeaderProps) {
    return (
        <header className="chat-header">
            <div className="chat-header__left">
                <Avatar
                    name={name}
                    src={avatarSrc}
                    size="md"
                />
                <h2 className="chat-header__name">{name}</h2>
            </div>

            <DropdownMenu.Root>
                <DropdownMenu.Trigger
                    className="chat-header__menu-button"
                    aria-label="Open conversation menu"
                >
                    <ChevronDownIcon />
                </DropdownMenu.Trigger>
                <DropdownMenu.Portal>
                    <DropdownMenu.Content
                        className="chat-header__dropdown"
                        sideOffset={8}
                        align="end"
                    >
                        <ConversationActionsDropdown
                            onViewProfileClick={onViewProfileClick}
                            onBlockUserClick={onBlockUserClick}
                            onReportUserClick={onReportUserClick}
                            labels={labels}
                        />
                    </DropdownMenu.Content>
                </DropdownMenu.Portal>
            </DropdownMenu.Root>
        </header>
    );
}

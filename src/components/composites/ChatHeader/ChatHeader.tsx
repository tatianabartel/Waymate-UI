import { useEffect, useRef, useState } from "react";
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
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const menuRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (
                menuRef.current &&
                !menuRef.current.contains(event.target as Node)
            ) {
                setIsMenuOpen(false);
            }
        }

        function handleEscape(event: KeyboardEvent) {
            if (event.key === "Escape") {
                setIsMenuOpen(false);
            }
        }

        document.addEventListener("mousedown", handleClickOutside);
        document.addEventListener("keydown", handleEscape);

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
            document.removeEventListener("keydown", handleEscape);
        };
    }, []);

    function toggleMenu() {
        setIsMenuOpen((current) => !current);
    }

    function handleViewProfileClick() {
        onViewProfileClick?.();
        setIsMenuOpen(false);
    }

    function handleBlockUserClick() {
        onBlockUserClick?.();
        setIsMenuOpen(false);
    }

    function handleReportUserClick() {
        onReportUserClick?.();
        setIsMenuOpen(false);
    }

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

            <div
                className="chat-header__menu"
                ref={menuRef}
            >
                <button
                    type="button"
                    className="chat-header__menu-button"
                    onClick={toggleMenu}
                    aria-label="Open conversation menu"
                    aria-expanded={isMenuOpen}
                >
                    <ChevronDownIcon />
                </button>

                {isMenuOpen ? (
                    <div className="chat-header__dropdown">
                        <ConversationActionsDropdown
                            onViewProfileClick={handleViewProfileClick}
                            onBlockUserClick={handleBlockUserClick}
                            onReportUserClick={handleReportUserClick}
                            labels={labels}
                        />
                    </div>
                ) : null}
            </div>
        </header>
    );
}

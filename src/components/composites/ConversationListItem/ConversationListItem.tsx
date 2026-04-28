import { Avatar } from "../../primitives/Avatar";
import "./ConversationListItem.css";

export type ConversationListItemProps = {
    name: string;
    lastMessage: string;
    active?: boolean;
    onClick?: () => void;
};

export function ConversationListItem({
    name,
    lastMessage,
    active = false,
    onClick,
}: ConversationListItemProps) {
    return (
        <button
            className={`conversation-item ${
                active ? "conversation-item--active" : ""
            }`}
            onClick={onClick}
        >
            <Avatar
                name={name}
                size="md"
            />

            <div className="conversation-item__content">
                <p className="conversation-item__name">{name}</p>
                <p className="conversation-item__message">{lastMessage}</p>
            </div>
        </button>
    );
}

import { ConversationListItem } from "../ConversationListItem";
import "./ConversationSidebar.css";

export type ConversationSidebarItem = {
    id: string;
    name: string;
    lastMessage: string;
};

export type ConversationSidebarProps = {
    title?: string;
    conversations: ConversationSidebarItem[];
    activeConversationId?: string;
    onConversationClick?: (id: string) => void;
};

export function ConversationSidebar({
    title = "Messages",
    conversations,
    activeConversationId,
    onConversationClick,
}: ConversationSidebarProps) {
    return (
        <aside className="conversation-sidebar">
            <div className="conversation-sidebar__header">
                <h2 className="conversation-sidebar__title">{title}</h2>
            </div>

            <div className="conversation-sidebar__list">
                {conversations.map((conversation) => (
                    <ConversationListItem
                        key={conversation.id}
                        name={conversation.name}
                        lastMessage={conversation.lastMessage}
                        active={conversation.id === activeConversationId}
                        onClick={() => onConversationClick?.(conversation.id)}
                    />
                ))}
            </div>
        </aside>
    );
}

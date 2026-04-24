import "./ConversationActionsDropdown.css";

type ConversationActionsDropdownItemProps = {
    label: string;
    onClick?: () => void;
    danger?: boolean;
};

function ConversationActionsDropdownItem({
    label,
    onClick,
    danger = false,
}: ConversationActionsDropdownItemProps) {
    return (
        <button
            type="button"
            className={`conversation-actions-dropdown__item ${
                danger ? "conversation-actions-dropdown__item--danger" : ""
            }`}
            onClick={onClick}
        >
            <span className="conversation-actions-dropdown__item-label">
                {label}
            </span>
        </button>
    );
}

export type ConversationActionsDropdownLabels = {
    viewProfile?: string;
    blockUser?: string;
    reportUser?: string;
};

export type ConversationActionsDropdownProps = {
    onViewProfileClick?: () => void;
    onBlockUserClick?: () => void;
    onReportUserClick?: () => void;
    labels?: ConversationActionsDropdownLabels;
};

export function ConversationActionsDropdown({
    onViewProfileClick,
    onBlockUserClick,
    onReportUserClick,
    labels,
}: ConversationActionsDropdownProps) {
    return (
        <div className="conversation-actions-dropdown">
            <ConversationActionsDropdownItem
                label={labels?.viewProfile ?? "View profile"}
                onClick={onViewProfileClick}
            />
            <ConversationActionsDropdownItem
                label={labels?.blockUser ?? "Block user"}
                onClick={onBlockUserClick}
                danger
            />
            <ConversationActionsDropdownItem
                label={labels?.reportUser ?? "Report user"}
                onClick={onReportUserClick}
                danger
            />
        </div>
    );
}

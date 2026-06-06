const itemBase =
    "w-full min-h-12 px-4 border-0 border-t border-(--color-border) bg-transparent text-(--color-text-secondary) cursor-pointer text-left transition-[background,color] duration-200 flex items-center hover:bg-(--color-bg) hover:text-(--color-text-primary) first:border-t-0";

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
            className={`${itemBase} ${danger ? "hover:text-(--color-red)" : ""}`}
            onClick={onClick}
        >
            <span className="text-sm leading-5 font-medium">{label}</span>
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
        <div className="w-50 rounded-2xl overflow-hidden bg-(--color-card) border border-(--color-border) shadow-[0_12px_28px_rgba(16,24,40,0.16)]">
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

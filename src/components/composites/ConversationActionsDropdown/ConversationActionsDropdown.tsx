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

export type ConversationActionsDropdownProps = {
  onViewProfileClick?: () => void;
  onBlockUserClick?: () => void;
  onReportUserClick?: () => void;
};

export function ConversationActionsDropdown({
  onViewProfileClick,
  onBlockUserClick,
  onReportUserClick,
}: ConversationActionsDropdownProps) {
  return (
    <div className="conversation-actions-dropdown">
      <ConversationActionsDropdownItem
        label="View profile"
        onClick={onViewProfileClick}
      />

      <ConversationActionsDropdownItem
        label="Block user"
        onClick={onBlockUserClick}
        danger
      />

      <ConversationActionsDropdownItem
        label="Report user"
        onClick={onReportUserClick}
        danger
      />
    </div>
  );
}
import React from "react";

export type ButtonProps = {
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  disabled?: boolean;
  onClick?: () => void;
};

export function Button({
  children,
  variant = "primary",
  disabled = false,
  onClick,
}: ButtonProps) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      style={{
        padding: "10px 16px",
        borderRadius: "12px",
        border: "none",
        cursor: disabled ? "not-allowed" : "pointer",
        background: variant === "primary" ? "#111827" : "#e5e7eb",
        color: variant === "primary" ? "white" : "#111827",
        opacity: disabled ? 0.6 : 1,
      }}
    >
      {children}
    </button>
  );
}

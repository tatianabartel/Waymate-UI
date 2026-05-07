import type { ChangeEvent } from "react";
import "./SearchInput.css";

export type SearchInputProps = {
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
};

export function SearchInput({
    value,
    onChange,
    placeholder = "Search…",
}: SearchInputProps) {
    return (
        <div className="search-input">
            <svg
                className="search-input__icon"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            >
                <circle
                    cx="11"
                    cy="11"
                    r="8"
                />
                <path d="m21 21-4.35-4.35" />
            </svg>
            <input
                className="search-input__input"
                type="text"
                placeholder={placeholder}
                value={value}
                onChange={(e: ChangeEvent<HTMLInputElement>) =>
                    onChange(e.target.value)
                }
            />
        </div>
    );
}

import { useState } from "react";
import { SendIcon } from "../../icons/SendIcon";
import "./MessageComposer.css";

export type MessageComposerProps = {
    placeholder?: string;
    onSend?: (message: string) => void;
};

export function MessageComposer({
    placeholder = "Write a message",
    onSend,
}: MessageComposerProps) {
    const [message, setMessage] = useState("");

    function handleSend() {
        const trimmedMessage = message.trim();

        if (!trimmedMessage) return;

        onSend?.(trimmedMessage);
        setMessage("");
    }

    function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
        if (event.key === "Enter") {
            handleSend();
        }
    }

    return (
        <div className="message-composer">
            <input
                type="text"
                className="message-composer__input"
                placeholder={placeholder}
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                onKeyDown={handleKeyDown}
            />

            <button
                type="button"
                className="message-composer__send"
                onClick={handleSend}
                aria-label="Send message"
            >
                <SendIcon />
            </button>
        </div>
    );
}

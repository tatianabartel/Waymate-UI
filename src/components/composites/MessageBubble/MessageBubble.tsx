import "./MessageBubble.css";

export type MessageBubbleProps = {
    message: string;
    time: string;
    variant?: "incoming" | "outgoing";
};

export function MessageBubble({
    message,
    time,
    variant = "incoming",
}: MessageBubbleProps) {
    return (
        <div className={`message-bubble message-bubble--${variant}`}>
            <div className="message-bubble__content">
                <p className="message-bubble__text">{message}</p>
                <span className="message-bubble__time">{time}</span>
            </div>
        </div>
    );
}

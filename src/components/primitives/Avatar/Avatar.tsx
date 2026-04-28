import { useState } from "react";
import "./Avatar.css";

export type AvatarProps = {
    name?: string;
    src?: string;
    size?: "sm" | "md" | "lg";
};

function getInitials(name?: string) {
    if (!name) return "?";

    const parts = name.trim().split(" ");
    if (parts.length === 1) return parts[0][0].toUpperCase();

    return parts[0][0].toUpperCase() + parts[parts.length - 1][0].toUpperCase();
}

export function Avatar({ name, src, size = "md" }: AvatarProps) {
    const [imgError, setImgError] = useState(false);
    const initials = getInitials(name);

    return (
        <div className={`avatar avatar--${size}`}>
            {src && !imgError ? (
                <img
                    src={src}
                    alt={name}
                    className="avatar__image"
                    onError={() => setImgError(true)}
                />
            ) : (
                <span className="avatar__initials">{initials}</span>
            )}
        </div>
    );
}

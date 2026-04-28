import { type ReactNode } from "react";
import "./FeatureCard.css";

export type FeatureCardProps = {
    icon: ReactNode;
    title: string;
    description: string;
};

export function FeatureCard({ icon, title, description }: FeatureCardProps) {
    return (
        <div className="feature-card">
            <div className="feature-card__icon">{icon}</div>
            <span className="feature-card__title">{title}</span>
            <span className="feature-card__description">{description}</span>
        </div>
    );
}

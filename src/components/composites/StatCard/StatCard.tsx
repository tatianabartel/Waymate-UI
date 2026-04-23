import { type ReactNode } from "react";
import "./StatCard.css";

export type StatCardProps = {
    icon: ReactNode;
    value: string;
    label: string;
};

export function StatCard({ icon, value, label }: StatCardProps) {
    return (
        <div className="stat-card">
            <div className="stat-card__icon">{icon}</div>
            <div className="stat-card__content">
                <span className="stat-card__value">{value}</span>
                <span className="stat-card__label">{label}</span>
            </div>
        </div>
    );
}

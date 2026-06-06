import { type ReactNode } from "react";

export type StatCardProps = {
    icon: ReactNode;
    value: string;
    label: string;
};

export function StatCard({ icon, value, label }: StatCardProps) {
    return (
        <div className="flex items-center gap-4 py-5 px-6 bg-(--color-card) border border-(--color-border) rounded-2xl">
            <div className="flex items-center justify-center w-12 h-12 rounded-xl shrink-0 [&_svg]:w-7 [&_svg]:h-7">
                {icon}
            </div>
            <div className="flex flex-col gap-0.5">
                <span className="text-[22px] font-bold text-(--color-text-primary)">
                    {value}
                </span>
                <span className="text-sm text-(--color-text-secondary)">
                    {label}
                </span>
            </div>
        </div>
    );
}

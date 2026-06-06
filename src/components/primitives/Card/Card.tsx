import type { ReactNode } from "react";

export type CardProps = {
    children: ReactNode;
};

export function Card({ children }: CardProps) {
    return (
        <div className="bg-(--color-card) rounded-2xl p-8 shadow-[0_8px_24px_rgba(0,0,0,0.12)] w-full max-w-140">
            {children}
        </div>
    );
}

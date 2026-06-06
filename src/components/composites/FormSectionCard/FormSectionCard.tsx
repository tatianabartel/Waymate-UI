import type { ReactNode } from "react";

export type FormSectionCardProps = {
    title: string;
    headerRight?: ReactNode;
    children: ReactNode;
};

export function FormSectionCard({
    title,
    headerRight,
    children,
}: FormSectionCardProps) {
    return (
        <div className="w-full bg-(--color-card) rounded-2xl p-6 shadow-[0_6px_18px_rgba(16,24,40,0.12)] flex flex-col gap-5">
            <div className="flex items-center justify-between gap-4">
                <h3 className="m-0 text-[22px] leading-[30px] font-bold text-(--color-text-primary)">
                    {title}
                </h3>
                {headerRight && (
                    <div className="shrink-0">{headerRight}</div>
                )}
            </div>

            <div className="flex flex-col gap-4">{children}</div>
        </div>
    );
}

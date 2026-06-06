import * as Dialog from "@radix-ui/react-dialog";
import type { ReactNode } from "react";

interface ModalProps {
    open: boolean;
    onClose: () => void;
    children: ReactNode;
    theme?: string;
}

export function Modal({ open, onClose, children, theme }: ModalProps) {
    return (
        <Dialog.Root
            open={open}
            onOpenChange={(isOpen) => !isOpen && onClose()}
        >
            <Dialog.Portal>
                <Dialog.Overlay className="fixed inset-0 z-1000 bg-black/40 backdrop-blur-[2px]" />
                <Dialog.Content
                    className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[1001] w-max min-w-[min(480px,calc(100vw-32px))] max-w-[calc(100vw-32px)] py-7 px-8 bg-(--color-card) rounded-3xl shadow-[0_20px_60px_rgba(0,0,0,0.2)] outline-none"
                    aria-describedby={undefined}
                    data-theme={theme}
                >
                    {children}
                </Dialog.Content>
            </Dialog.Portal>
        </Dialog.Root>
    );
}

import * as Dialog from "@radix-ui/react-dialog";
import type { ReactNode } from "react";
import "./Modal.css";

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
                <Dialog.Overlay className="modal__overlay" />
                <Dialog.Content
                    className="modal__content"
                    aria-describedby={undefined}
                    data-theme={theme}
                >
                    {children}
                </Dialog.Content>
            </Dialog.Portal>
        </Dialog.Root>
    );
}

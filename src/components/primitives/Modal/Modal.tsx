import * as Dialog from "@radix-ui/react-dialog";
import type { ReactNode } from "react";
import "./Modal.css";

interface ModalProps {
    open: boolean;
    onClose: () => void;
    children: ReactNode;
}

export function Modal({ open, onClose, children }: ModalProps) {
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
                >
                    {children}
                </Dialog.Content>
            </Dialog.Portal>
        </Dialog.Root>
    );
}

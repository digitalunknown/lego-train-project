"use client";

import { useState } from "react";
import { Button as AriaButton, Heading as AriaHeading } from "react-aria-components";
import { CloseButton } from "@/components/base/buttons/close-button";
import { Dialog, Modal, ModalOverlay } from "@/components/application/modals/modal";

const creditClassName =
    "shrink-0 rounded-xs font-normal text-tertiary outline-focus-ring transition duration-200 ease-out hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2";

export function SiteCredit() {
    const [isOpen, setOpen] = useState(false);

    return (
        <div className="ml-auto flex shrink-0 items-center gap-1.5 text-xs md:gap-2 md:text-sm">
            <span className="text-tertiary">
                <span className="max-md:hidden">Drawn by </span>
                <a href="https://x.com/digitalunknown" target="_blank" rel="noopener noreferrer" className={creditClassName}>
                    @digitalunknown
                </a>
            </span>
            <span aria-hidden="true" className="text-tertiary">
                ·
            </span>
            <AriaButton className={`cursor-pointer bg-transparent p-0 ${creditClassName}`} onPress={() => setOpen(true)}>
                About
            </AriaButton>
            <ModalOverlay isDismissable isOpen={isOpen} onOpenChange={setOpen}>
                <Modal className="max-w-xl overflow-hidden">
                    <Dialog aria-label="About" className="p-0">
                        <CloseButton size="sm" className="absolute top-3 right-3 z-10 bg-primary/80" />
                        <video
                            className="pointer-events-none block w-full bg-black"
                            src="/process.mp4"
                            autoPlay
                            muted
                            loop
                            playsInline
                            disablePictureInPicture
                            aria-hidden="true"
                        />
                        <div className="p-6 sm:p-8">
                            <AriaHeading slot="title" className="text-lg font-semibold text-primary">
                                About
                            </AriaHeading>
                            <p className="mt-3 text-sm leading-6 text-secondary">
                                I made these drawings out of love for my favorite childhood toy, and to relive it with my son. Each train is a technical, detailed illustration, combining my love for LEGO trains with technical drawings and design. LEGO train fans, feel free to reach out on X{" "}
                                <a
                                    href="https://x.com/digitalunknown"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="rounded-xs text-primary underline decoration-transparent underline-offset-4 outline-focus-ring transition duration-200 ease-out hover:decoration-current focus-visible:outline-2 focus-visible:outline-offset-2"
                                >
                                    @digitalunknown
                                </a>
                                .
                            </p>
                        </div>
                    </Dialog>
                </Modal>
            </ModalOverlay>
        </div>
    );
}

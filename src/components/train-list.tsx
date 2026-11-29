"use client";

import { useRef, useState } from "react";
import { Button as AriaButton, Heading as AriaHeading } from "react-aria-components";
import { CloseButton } from "@/components/base/buttons/close-button";
import { Dialog, Modal, ModalOverlay } from "@/components/application/modals/modal";
import { displaySize, illustrations, trainName, type Illustration } from "@/data/illustrations";

const pieceCount = new Intl.NumberFormat("en-US");

/** Movement past this is a drag to scroll, not a click or tap. */
const TAP_SLOP = 10;

export function TrainList() {
    return (
        <ul className="flex w-full flex-col">
            {illustrations.map((illustration) => (
                <TrainRow key={illustration.src} illustration={illustration} />
            ))}
        </ul>
    );
}

function TrainRow({ illustration }: { illustration: Illustration }) {
    const width = displaySize(illustration.width);
    const height = displaySize(illustration.height);
    const name = trainName(illustration.src);
    const { set } = illustration;
    const [isOpen, setOpen] = useState(false);
    const pointerStart = useRef<{ x: number; y: number } | null>(null);

    const openFromPointer = (event: React.PointerEvent<HTMLLIElement>) => {
        const start = pointerStart.current;
        pointerStart.current = null;
        if (!start || event.button !== 0) return;

        const moved = Math.hypot(event.clientX - start.x, event.clientY - start.y);
        if (moved <= TAP_SLOP) setOpen(true);
    };

    return (
        <li
            className="group relative cursor-pointer border-b border-secondary transition-colors duration-300 ease-out touch-manipulation hover:bg-secondary"
            onPointerCancel={() => {
                pointerStart.current = null;
            }}
            onPointerDown={(event) => {
                if (event.button !== 0) return;
                pointerStart.current = { x: event.clientX, y: event.clientY };
            }}
            onPointerUp={openFromPointer}
        >
            <div className="scrollbar-hide w-full overflow-x-auto overflow-y-clip overscroll-x-contain">
                <img
                    src={illustration.src}
                    alt={illustration.alt}
                    width={width}
                    height={height}
                    decoding="sync"
                    draggable={false}
                    style={{ "--train-height": `${height}px` } as React.CSSProperties}
                    className="block h-(--train-height) w-auto max-w-none max-md:h-[calc((100svh-4rem)/3)]"
                />
            </div>

            <AriaButton
                aria-label={`${name}, set ${set.number}`}
                className="group/label absolute bottom-1 left-1 z-10 flex min-h-11 cursor-pointer touch-manipulation items-end gap-2 rounded-xs bg-transparent px-2 pb-1 text-[11px] font-medium text-primary opacity-0 translate-y-2 outline-focus-ring transition duration-300 ease-out group-hover:translate-y-0 group-hover:opacity-100 focus-visible:translate-y-0 focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-2 motion-reduce:transition-none max-md:translate-y-0 max-md:opacity-100 pointer-coarse:translate-y-0 pointer-coarse:opacity-100 md:bottom-2 md:left-6 md:items-center md:gap-2.5 md:pb-0 md:text-sm"
                onPress={() => setOpen(true)}
            >
                <span className="underline decoration-transparent underline-offset-4 transition duration-200 group-hover/label:decoration-current">
                    {name}
                </span>
                <span className="text-tertiary underline decoration-transparent underline-offset-4 transition duration-200 group-hover/label:decoration-current">
                    {set.number}
                </span>
            </AriaButton>
            <ModalOverlay isDismissable isOpen={isOpen} onOpenChange={setOpen}>
                <Modal className="max-w-xl">
                    <Dialog className="p-6 sm:p-8">
                        <CloseButton size="sm" className="absolute top-3 right-3" />
                        <AriaHeading slot="title" className="pr-8 text-lg font-semibold text-primary">
                            {name}
                        </AriaHeading>
                        <dl className="mt-5 grid grid-cols-3 gap-4 border-y border-secondary py-4">
                            <div>
                                <dt className="text-xs font-medium text-tertiary">Released</dt>
                                <dd className="mt-1 text-sm font-medium text-primary">{set.released}</dd>
                            </div>
                            <div>
                                <dt className="text-xs font-medium text-tertiary">Pieces</dt>
                                <dd className="mt-1 text-sm font-medium text-primary">{pieceCount.format(set.pieces)}</dd>
                            </div>
                            <div>
                                <dt className="text-xs font-medium text-tertiary">Set number</dt>
                                <dd className="mt-1 text-sm font-medium text-primary">{set.number}</dd>
                            </div>
                        </dl>
                        <p className="mt-5 text-sm leading-6 text-secondary">{set.description}</p>
                    </Dialog>
                </Modal>
            </ModalOverlay>
        </li>
    );
}

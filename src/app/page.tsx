import { displaySize, illustrations, trainName } from "@/data/illustrations";

export default function HomePage() {
    return (
        <div className="flex h-dvh flex-col bg-primary">
            <header className="flex h-16 shrink-0 items-center justify-between gap-4 border-b border-secondary bg-primary px-4 md:px-8">
                <h1 className="text-md font-semibold text-primary">LEGO Train Project</h1>
                <a
                    href="https://x.com/digitalunknown"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 rounded-xs text-sm font-medium text-tertiary outline-focus-ring transition duration-200 ease-out hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2"
                >
                    Drawn by @digitalunknown
                </a>
            </header>

            <main className="scrollbar-hide min-h-0 flex-1 overflow-y-auto">
                <ul className="flex w-full flex-col">
                    {illustrations.map((illustration, index) => {
                        const width = displaySize(illustration.width);
                        const height = displaySize(illustration.height);

                        return (
                            <li key={`${illustration.src}-${index}`} className="group relative border-b border-secondary transition-colors duration-300 ease-out hover:bg-secondary">
                                <div className="scrollbar-hide w-full overflow-x-auto overflow-y-clip overscroll-x-contain">
                                    <img
                                        src={illustration.src}
                                        alt={illustration.alt}
                                        width={width}
                                        height={height}
                                        decoding="sync"
                                        draggable={false}
                                        style={{ "--train-height": `${height}px` } as React.CSSProperties}
                                        className="block h-(--train-height) w-auto max-w-none max-md:h-[calc((100dvh-4rem)/3)]"
                                    />
                                </div>
                                <p
                                    aria-hidden="true"
                                    className="pointer-events-none absolute bottom-4 left-4 text-sm font-medium text-primary opacity-0 translate-y-2 transition duration-300 ease-out group-hover:translate-y-0 group-hover:opacity-100 motion-reduce:transition-none md:left-8"
                                >
                                    {trainName(illustration.src)}
                                </p>
                            </li>
                        );
                    })}
                </ul>
            </main>
        </div>
    );
}

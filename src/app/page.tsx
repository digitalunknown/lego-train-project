import { TrainList } from "@/components/train-list";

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
                <TrainList />
            </main>
        </div>
    );
}

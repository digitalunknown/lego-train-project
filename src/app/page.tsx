import { SiteCredit } from "@/components/about-dialog";
import { TrainList } from "@/components/train-list";

export default function HomePage() {
    return (
        <div className="flex min-h-lvh flex-col bg-primary pb-[env(safe-area-inset-bottom)] md:h-dvh md:min-h-0 md:pb-0">
            <header className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-b border-secondary bg-transparent px-4 pt-[env(safe-area-inset-top)] pb-3 md:h-16 md:flex-nowrap md:bg-primary md:px-8 md:pt-0 md:pb-0">
                <h1 className="flex items-center gap-2 text-sm font-semibold whitespace-nowrap text-primary">
                    <img
                        src="/lego-train-project.png"
                        alt=""
                        width={289}
                        height={185}
                        className="h-6 w-auto dark:-ml-[calc(35/185*1.5rem)]"
                    />
                    LEGO Train Project
                </h1>
                <SiteCredit />
            </header>

            <main className="scrollbar-hide md:min-h-0 md:flex-1 md:overflow-y-auto">
                <TrainList />
            </main>
        </div>
    );
}

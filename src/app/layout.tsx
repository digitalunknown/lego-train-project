import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { RouteProvider } from "@/providers/router-provider";
import "@/styles/globals.css";
import { cx } from "@/utils/cx";

const inter = Inter({
    subsets: ["latin"],
    display: "swap",
    variable: "--font-inter",
});

export const metadata: Metadata = {
    title: "LEGO Train Project",
    description: "Illustrations of LEGO trains.",
};

export const viewport: Viewport = {
    viewportFit: "cover",
    colorScheme: "dark",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" className="dark-mode">
            <body className={cx(inter.variable, "bg-primary antialiased")}>
                <RouteProvider>{children}</RouteProvider>
            </body>
        </html>
    );
}

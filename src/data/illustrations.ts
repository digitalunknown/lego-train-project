export type Illustration = {
    src: string;
    alt: string;
    /** Pixel width of the original export. Layout size is derived from this. */
    width: number;
    /** Pixel height of the original export. Layout size is derived from this. */
    height: number;
};

const metroliner: Illustration = {
    src: "/illustrations/metroliner.webp",
    alt: "Metroliner",
    width: 28206,
    height: 5000,
};

const cargoRailway: Illustration = {
    src: "/illustrations/cargo-railway.webp",
    alt: "Cargo Railway",
    width: 18380,
    height: 5000,
};

const freightAndCraneRailway: Illustration = {
    src: "/illustrations/freight-and-crane-railway.webp",
    alt: "Freight and Crane Railway",
    width: 24800,
    height: 5000,
};

const cargoTrain: Illustration = {
    src: "/illustrations/cargo-train.webp",
    alt: "Cargo Train",
    width: 23828,
    height: 5000,
};

const freightRailRunner: Illustration = {
    src: "/illustrations/freight-rail-runner.webp",
    alt: "Freight Rail Runner",
    width: 18540,
    height: 5000,
};

const legoCityHarborFreightTrain: Illustration = {
    src: "/illustrations/lego-city-harbor-freight-train.webp",
    alt: "LEGO City Harbor Freight Train",
    width: 15080,
    height: 5000,
};

const airportShuttle: Illustration = {
    src: "/illustrations/airport-shuttle.webp",
    alt: "Airport Shuttle",
    width: 11600,
    height: 5000,
};

const expressPassengerTrain: Illustration = {
    src: "/illustrations/express-passenger-train.webp",
    alt: "Express Passenger Train",
    width: 22000,
    height: 5000,
};

export const illustrations: Illustration[] = [
    metroliner,
    cargoRailway,
    freightAndCraneRailway,
    cargoTrain,
    freightRailRunner,
    legoCityHarborFreightTrain,
    airportShuttle,
    expressPassengerTrain,
];

/** Fraction of the 2x file drawn on screen. Trains stay wider than the window so each row can scroll. */
export const DISPLAY_SCALE = 0.08;

export const displaySize = (intrinsicPixels: number) => Math.round(intrinsicPixels * DISPLAY_SCALE);

/** "freight-and-crane-railway.webp" → "Freight and Crane Railway" */
export const trainName = (src: string) => {
    const filename = src.split("/").pop()?.replace(/\.[^.]+$/, "") ?? "";

    return filename
        .split("-")
        .map((word) => {
            if (word === "and") return word;
            if (word === "lego") return "LEGO";
            return word.charAt(0).toUpperCase() + word.slice(1);
        })
        .join(" ");
};

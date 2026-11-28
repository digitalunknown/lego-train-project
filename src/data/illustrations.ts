export type TrainSet = {
    /** Number LEGO prints on the set, without the -1 variant suffix. */
    number: string;
    /** Title LEGO uses on the product or building-instructions page. */
    legoName: string;
    /** Year, or a month and year when LEGO states one. */
    released: string;
    pieces: number;
    /** Official product copy when LEGO still publishes it. */
    description: string;
};

export type Illustration = {
    src: string;
    alt: string;
    /** Pixel width of the original export. Layout size is derived from this. */
    width: number;
    /** Pixel height of the original export. Layout size is derived from this. */
    height: number;
    set: TrainSet;
};

const metroliner: Illustration = {
    src: "/illustrations/metroliner.webp",
    alt: "Metroliner",
    width: 28206,
    height: 5000,
    set: {
        number: "4558",
        legoName: "Metroliner",
        released: "1991",
        pieces: 784,
        description:
            "Metroliner is a 9V passenger express from the 1991 LEGO Trains range, released in the UK as Euro Express. The train is double-ended: a powered locomotive with a driver’s cab, engine room, and dining area; a passenger coach with seats, tables, and luggage space; and a rear driving car with sleeping bunks and a mail compartment. It includes metal track, a station platform, working headlights, and 11 minifigures. LEGO re-released it in 2001 as set 10001.",
    },
};

const cargoRailway: Illustration = {
    src: "/illustrations/cargo-railway.webp",
    alt: "Cargo Railway",
    width: 18380,
    height: 5000,
    set: {
        number: "4559",
        legoName: "High Speed Train Starter Set",
        released: "1996",
        pieces: 835,
        description:
            "LEGO’s building instructions title this set High Speed Train Starter Set. It is the 1996 9V starter railway for ages 7–12: a streamlined locomotive and freight wagons on an oval of metal track, with a speed regulator so the train can run.",
    },
};

const freightAndCraneRailway: Illustration = {
    src: "/illustrations/freight-and-crane-railway.webp",
    alt: "Freight and Crane Railway",
    width: 24800,
    height: 5000,
    set: {
        number: "4565",
        legoName: "Goods Train Set",
        released: "1996",
        pieces: 908,
        description:
            "LEGO’s building instructions title this set Goods Train Set. It is a 1996 9V freight railway for ages 8–12, pairing a locomotive and cargo wagons with a working crane for loading and unloading.",
    },
};

const cargoTrain: Illustration = {
    src: "/illustrations/cargo-train.webp",
    alt: "Cargo Train",
    width: 23828,
    height: 5000,
    set: {
        number: "60052",
        legoName: "Cargo Train",
        released: "May 2014",
        pieces: 888,
        description:
            "The LEGO City Cargo Train (60052) launched in May 2014. This motorized train set featured a 4-channel, 7-speed, infrared remote control, allowing kids to transport LEGO cargo and supplies along the tracks to the city. Kids could use the forklift to bring pallets of goods into one of the two cargo wagons or help the farmer to transport the dairy cow and milk in the cattle wagon. The set also included a working overhead crane for lifting heavy-duty cargo. With four minifigures and a cow figure, this set gave kids plenty of opportunity for creative storytelling about trains and transport. The LEGO City Cargo Train (60052) was retired in August 2018.",
    },
};

const freightRailRunner: Illustration = {
    src: "/illustrations/freight-rail-runner.webp",
    alt: "Freight Rail Runner",
    width: 18540,
    height: 5000,
    set: {
        number: "4564",
        legoName: "Freight Rail Runner",
        released: "1994",
        pieces: 587,
        description:
            "Freight Rail Runner, also known as Freight Express, is a 1994 9V freight train. It includes a diesel locomotive, a mail wagon, a container wagon with a truck, and a hook loader, along with three minifigures.",
    },
};

const legoCityHarborFreightTrain: Illustration = {
    src: "/illustrations/lego-city-harbor-freight-train.webp",
    alt: "LEGO City Harbor Freight Train",
    width: 15080,
    height: 5000,
    set: {
        number: "60509",
        legoName: "Harbor Freight Train with Crane & Truck",
        released: "2026",
        pieces: 803,
        description:
            "Boys and girls can enjoy endless pretend play with the LEGO City Harbor Freight Train with Crane & Truck (60509), a fun gift idea for kids ages 7 and up. This building set features a switcher locomotive with 2 flatbed wagons, a train track section with buffers, a reach stacker crane, a flatbed truck, and 4 cargo containers. Just add the train driver, crane operator, and dock worker minifigures for imaginative play and endless storytelling. The 4 containers include a refrigerated unit with 2 ice-cream cones, an empty unit, and 2 open-sided units for transporting the tractor and 2 motor engines. Kids can raise and extend the reach stacker to load the cargo onto the flatbed wagons. The train can be motorized with the LEGO Powered Up Hub, Train Motor, and Remote Control, sold separately.",
    },
};

const airportShuttle: Illustration = {
    src: "/illustrations/airport-shuttle.webp",
    alt: "Airport Shuttle",
    width: 11600,
    height: 5000,
    set: {
        number: "6399",
        legoName: "Airport Shuttle",
        released: "1990",
        pieces: 767,
        description:
            "Airport Shuttle is the 1990 LEGO Town monorail. A red-and-white train runs on elevated track between a ground-level station and a raised station, with an airport scene and nine minifigures.",
    },
};

const expressPassengerTrain: Illustration = {
    src: "/illustrations/express-passenger-train.webp",
    alt: "Express Passenger Train",
    width: 22000,
    height: 5000,
    set: {
        number: "60337",
        legoName: "Express Passenger Train",
        released: "2022",
        pieces: 764,
        description:
            "The LEGO City Express Passenger Train set (60337) includes a remote-controlled bullet locomotive with LEGO Powered Up technology and dimmable headlights, a dining car, a passenger car, 24 track pieces, and a station platform with wheelchair and bicycle accessibility, plus a train driver, an attendant, and 4 passenger minifigures.",
    },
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

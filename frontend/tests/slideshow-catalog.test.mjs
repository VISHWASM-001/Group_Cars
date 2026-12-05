import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { runInNewContext } from "node:vm";
import test from "node:test";

const EXPECTED_CARS = [
    { name: "Maruti Suzuki Swift", category: "Hatchback" },
    { name: "Maruti Suzuki Baleno", category: "Hatchback" },
    { name: "Hyundai i10", category: "Hatchback" },
    { name: "Hyundai Grand i10 Nios", category: "Hatchback" },
    { name: "Renault Kwid", category: "Hatchback" },
    { name: "Maruti Suzuki Wagon R", category: "Hatchback" },
    { name: "Maruti Suzuki Alto K10", category: "Hatchback" },
    { name: "Hyundai i20", category: "Hatchback" },
    { name: "Tata Tiago", category: "Hatchback" },
    { name: "Hyundai Creta", category: "SUV" },
    { name: "Tata Punch", category: "SUV" },
    { name: "Tata Nexon", category: "SUV" },
    { name: "Maruti Suzuki Brezza", category: "SUV" },
    { name: "Maruti Suzuki Fronx", category: "SUV" },
    { name: "Kia Seltos", category: "SUV" },
    { name: "Kia Sonet", category: "SUV" },
    { name: "Maruti Suzuki Grand Vitara", category: "SUV" },
    { name: "Toyota Urban Cruiser Hyryder", category: "SUV" },
    { name: "Mahindra XUV 3XO", category: "SUV" },
    { name: "Mahindra XUV700", category: "SUV" },
    { name: "Mahindra XUV 7XO", category: "SUV" },
    { name: "Mahindra Scorpio-N", category: "SUV" },
    { name: "Mahindra Thar", category: "SUV" },
    { name: "Honda City", category: "Sedan" },
    { name: "Maruti Suzuki Dzire", category: "Sedan" },
    { name: "Honda Amaze", category: "Sedan" },
    { name: "Volkswagen Virtus", category: "Sedan" },
    { name: "Skoda Slavia", category: "Sedan" },
    { name: "Hyundai Verna", category: "Sedan" },
    { name: "Toyota Innova Crysta", category: "MPV" },
    { name: "Toyota Innova Hycross", category: "MPV" },
    { name: "Maruti Suzuki Ertiga", category: "MPV" },
    { name: "Maruti Suzuki XL6", category: "MPV" },
    { name: "Toyota Fortuner", category: "Full-Size SUV" },
    { name: "Kia Carens", category: "MPV" },
    { name: "MG Windsor EV", category: "EV" },
    { name: "Tata Nexon EV", category: "EV" },
    { name: "Tata Punch EV", category: "EV" },
    { name: "Tata Tiago EV", category: "EV" },
    { name: "Mahindra XEV 9e", category: "EV" },
    { name: "Mahindra XEV 9S", category: "EV" },
    { name: "Mahindra BE 6", category: "EV" },
    { name: "MG Comet EV", category: "EV" }
];

const premiumCarsJson = JSON.parse(
    await readFile(new URL("../pages/premiumcars.json", import.meta.url), "utf8")
);

const EXPECTED_ALL_CARS = [
    ...EXPECTED_CARS,
    ...premiumCarsJson.cars.map((car) => ({
        name: `${car.brand} ${car.model}`,
        category: "Premium Cars"
    }))
];

const carsDataSource = await readFile(
    new URL("../js/features/slideshow/cars-data.js", import.meta.url),
    "utf8"
);

const slideshowSource = await readFile(
    new URL("../js/features/slideshow/slideshow.js", import.meta.url),
    "utf8"
);

const carDetailsDataSource = await readFile(
    new URL("../js/features/car/car-details-data.js", import.meta.url),
    "utf8"
);

const carDetailSource = await readFile(
    new URL("../js/features/car/car-detail.js", import.meta.url),
    "utf8"
);

test("CARS_CATALOG contains all 63 expected cars (including 20 Premium Cars) with valid online image URLs", () => {
    const window = {
        location: { protocol: "https:", href: "https://example.com/slideshow" }
    };
    runInNewContext(carsDataSource, { window, encodeURIComponent });

    const catalog = window.CARS_CATALOG;
    assert.equal(catalog.length, EXPECTED_ALL_CARS.length);

    catalog.forEach((entry, idx) => {
        assert.equal(entry.name, EXPECTED_ALL_CARS[idx].name);
        assert.equal(entry.category, EXPECTED_ALL_CARS[idx].category);
        assert.match(entry.image, /^https:\/\//);
        assert.match(entry.fallbackImage, /^https:\/\//);
        assert.match(entry.thumbImage, /^https:\/\//);
        assert.match(entry.thumbFallbackImage, /^https:\/\//);
        if (entry.image.includes("commons.wikimedia.org")) {
            assert.match(entry.image, /width=960/);
            assert.match(entry.thumbImage, /width=500/);
        }
        assert.ok(entry.brand.length > 0);
        assert.ok(entry.model.length > 0);
        assert.ok(entry.wikiTitle.length > 0);
        assert.ok(entry.searchQuery.length > 0);
    });
});

test("slideshow.js syntax is valid and initializes cleanly with catalog", () => {
    function makeElement(tag = "div") {
        const classes = new Set();
        const attrs = new Map();
        const children = [];
        const listeners = new Map();

        return {
            tagName: tag.toUpperCase(),
            dataset: {},
            style: {},
            children,
            offsetWidth: 100,
            classList: {
                add: (...names) => names.forEach((n) => classes.add(n)),
                remove: (...names) => names.forEach((n) => classes.delete(n)),
                toggle: (n, force) => {
                    if (force === undefined) {
                        if (classes.has(n)) classes.delete(n);
                        else classes.add(n);
                    } else if (force) {
                        classes.add(n);
                    } else {
                        classes.delete(n);
                    }
                },
                contains: (n) => classes.has(n)
            },
            set className(val) {
                classes.clear();
                String(val).split(/\s+/).filter(Boolean).forEach((n) => classes.add(n));
            },
            get className() {
                return Array.from(classes).join(" ");
            },
            setAttribute: (k, v) => attrs.set(k, String(v)),
            getAttribute: (k) => attrs.get(k),
            addEventListener: (type, fn) => {
                if (!listeners.has(type)) listeners.set(type, []);
                listeners.get(type).push(fn);
            },
            removeEventListener: () => {},
            appendChild: (child) => {
                children.push(child);
                return child;
            },
            append: (...items) => items.forEach((item) => children.push(item)),
            querySelector: (selector) => {
                if (selector === "img") {
                    const stack = [...children];
                    while (stack.length) {
                        const node = stack.shift();
                        if (node.tagName === "IMG") return node;
                        if (node.children) stack.push(...node.children);
                    }
                }
                return null;
            },
            querySelectorAll: (selector) => {
                const cls = selector.startsWith(".") ? selector.slice(1) : null;
                if (!cls) return [];
                return children.filter((c) => c.classList.contains(cls));
            },
            scrollIntoView: () => {},
            set innerHTML(val) {
                if (val === "") children.length = 0;
            },
            click: () => {
                (listeners.get("click") || []).forEach((fn) => fn({ target: null }));
            }
        };
    }

    const scrollHistory = [];
    const categoryBarWrap = makeElement("div");
    categoryBarWrap.clientWidth = 320;
    categoryBarWrap.scrollWidth = 720;
    categoryBarWrap.scrollTo = (opts) => scrollHistory.push(opts.left);

    const categoryPillIndicator = makeElement("div");

    const heroGreeting = makeElement("section");
    heroGreeting.hidden = true;
    const heroGreetingName = makeElement("span");

    const ids = new Map([
        ["heroGreeting", heroGreeting],
        ["heroGreetingName", heroGreetingName],
        ["categoryBarWrap", categoryBarWrap],
        ["categoryPillIndicator", categoryPillIndicator],
        ["categoryBar", makeElement("div")],
        ["stageWrapper", makeElement("section")],
        ["stageViewport", makeElement("div")],
        ["stageTrack", makeElement("div")],
        ["prevBtn", makeElement("button")],
        ["nextBtn", makeElement("button")],
        ["carCaption", makeElement("div")],
        ["carBrand", makeElement("p")],
        ["carTitle", makeElement("h2")],
        ["filmstripTrack", makeElement("div")],
        ["filmstripCount", makeElement("span")]
    ]);

    const window = {
        location: { protocol: "https:", href: "https://example.com/cars" }
    };
    runInNewContext(carsDataSource, { window, encodeURIComponent });

    const document = {
        readyState: "complete",
        body: makeElement("body"),
        fullscreenElement: null,
        getElementById: (id) => ids.get(id),
        createElement: (tag) => makeElement(tag),
        addEventListener: () => {}
    };

    const localStorage = {
        getItem: (key) => (key === "user" ? JSON.stringify({ id: "u1", username: "tejas" }) : null)
    };

    window.CARS_CATALOG = window.CARS_CATALOG;
    runInNewContext(slideshowSource, {
        window,
        document,
        localStorage,
        Image: class {
            set src(_) {}
        },
        fetch: async () => ({ ok: false }),
        requestAnimationFrame: (fn) => {
            if (typeof fn === "function" && fn.name !== "tickPlayback") fn(0);
            return 1;
        },
        performance: { now: () => 0 },
        encodeURIComponent
    });

    assert.equal(heroGreeting.hidden, false);
    assert.equal(heroGreetingName.textContent, "tejas");

    // Give mock category pills horizontal layout offsets for directional scroll verification
    ids.get("categoryBar").children.forEach((pill, i) => {
        pill.offsetLeft = 6 + i * 100;
        pill.offsetWidth = 92;
        pill.offsetHeight = 36;
    });

    assert.equal(ids.get("stageTrack").children.length, 63);
    assert.equal(ids.get("filmstripTrack").children.length, 63);
    assert.equal(ids.get("filmstripCount").textContent, "Showing 63 cars");
    assert.equal(ids.get("categoryBar").children.length, 8);
    assert.equal(ids.get("carBrand").textContent, "Maruti Suzuki");
    assert.equal(ids.get("carTitle").textContent, "Swift");

    // Verify fast-loading priorities: active + adjacent slides (including wrapped last slide) eager, first 8 thumbs eager with 500px URLs
    const slideImgs = ids.get("stageTrack").children.map((card) => card.querySelector("img"));
    assert.equal(slideImgs[0].loading, "eager");
    assert.equal(slideImgs[0].fetchPriority, "high");
    assert.equal(slideImgs[1].loading, "eager");
    assert.equal(slideImgs[62].loading, "eager");
    assert.equal(slideImgs[10].loading, "lazy");

    const thumbImgs = ids.get("filmstripTrack").children.map((card) => card.querySelector("img"));
    assert.equal(thumbImgs[0].loading, "eager");
    assert.match(thumbImgs[0].src, /width=500/);
    assert.equal(thumbImgs[7].loading, "eager");
    assert.equal(thumbImgs[8].loading, "lazy");

    // Advance to next slide — product grid stays completely independent (no active highlight)
    ids.get("nextBtn").click();
    assert.equal(slideImgs[1].fetchPriority, "high");
    assert.equal(slideImgs[3].loading, "eager");
    assert.equal(ids.get("carBrand").textContent, "Maruti Suzuki");
    assert.equal(ids.get("carTitle").textContent, "Baleno");
    assert.equal(ids.get("filmstripTrack").children[1].classList.contains("is-active"), false);

    // Filter product list to Premium Cars category — shows all 20 premium models
    scrollHistory.length = 0;
    const premiumPill = ids.get("categoryBar").children[7];
    assert.equal(premiumPill.dataset.category, "Premium Cars");
    premiumPill.click();
    assert.equal(ids.get("filmstripTrack").children.length, 20);
    assert.equal(ids.get("filmstripCount").textContent, "Showing 20 cars");
    assert.equal(ids.get("stageTrack").children.length, 63);

    // Filter product list to EV category (moving left from Premium Cars)
    const evPill = ids.get("categoryBar").children[6];
    evPill.click();
    assert.equal(ids.get("filmstripTrack").children.length, 8);
    assert.equal(ids.get("filmstripCount").textContent, "Showing 8 cars");
    assert.equal(ids.get("stageTrack").children.length, 63);
    assert.equal(ids.get("carTitle").textContent, "Baleno");

    // Reset scroll history from Hatchback after EV -> check left scroll works
    const rightScrollPos = scrollHistory[scrollHistory.length - 1];
    ids.get("categoryBar").children[1].click();
    assert.ok(scrollHistory[scrollHistory.length - 1] <= rightScrollPos, "Moving left scrolls category bar left");

    // Re-select EV for final EV grid click assertion
    evPill.click();

    // Clicking active slide navigates to Baleno detail page
    ids.get("stageTrack").children[1].click();
    assert.equal(window.location.href, "/car?slug=maruti-suzuki-baleno");

    // Clicking a card in the 2-per-row cars list navigates to its car detail page
    ids.get("filmstripTrack").children[7].click();
    assert.equal(window.location.href, "/car?slug=mg-comet-ev");
});

test("CAR_DETAILS_BY_SLUG covers all 63 cars and matches every detail in premiumcars.json", () => {
    const window = {};
    runInNewContext(carsDataSource, { window, encodeURIComponent });
    runInNewContext(carDetailsDataSource, { window });

    const catalog = window.CARS_CATALOG;
    const details = window.CAR_DETAILS_BY_SLUG;
    const slugs = new Set();

    for (const car of catalog) {
        assert.ok(car.slug && !slugs.has(car.slug), `Unique slug required for ${car.name}`);
        slugs.add(car.slug);

        const info = details[car.slug];
        assert.ok(info, `Missing detail record for ${car.name} (${car.slug})`);
        assert.ok(info.status && info.seating, `Missing status/seating for ${car.name}`);
        const minColors = car.category === "Premium Cars" ? 2 : 3;
        const minVariants = car.category === "Premium Cars" ? 1 : 3;
        assert.ok(Array.isArray(info.colors) && info.colors.length >= minColors);
        assert.ok(Array.isArray(info.variants) && info.variants.length >= minVariants);

        for (const variant of info.variants) {
            assert.ok(variant.name && variant.fuel && variant.transmission, `Missing variant identity on ${car.name}`);
            assert.ok(variant.exShowroom && !/[–-]/.test(variant.exShowroom), `Single ex-showroom price required on ${car.name} ${variant.name}: ${variant.exShowroom}`);
            assert.ok(variant.onRoadBengaluru && !/[–-]/.test(variant.onRoadBengaluru), `Single Bengaluru on-road price required on ${car.name} ${variant.name}: ${variant.onRoadBengaluru}`);
            assert.ok(variant.mileage && variant.engine && variant.highlight, `Missing variant specs on ${car.name} ${variant.name}`);
        }
    }

    for (const srcCar of premiumCarsJson.cars) {
        const entry = catalog.find((c) => c.name === `${srcCar.brand} ${srcCar.model}`);
        assert.ok(entry, `Missing catalog entry for ${srcCar.brand} ${srcCar.model}`);
        assert.equal(entry.category, "Premium Cars");
        assert.equal(entry.image, srcCar.images.exterior_url);

        const info = details[entry.slug];
        assert.equal(info.segment, srcCar.segment);
        assert.equal(info.powertrain, srcCar.powertrain);
        assert.equal(info.sourcePageUrl, srcCar.images.source_page_url);
        assert.equal(info.priceReferenceDate, premiumCarsJson.metadata.price_reference_date);
        assert.deepEqual(Array.from(info.keyFeatures), srcCar.key_features);
        assert.deepEqual(Array.from(info.colors, (c) => c.name), srcCar.color_variants);
        assert.equal(info.variants.length, srcCar.variants.length);

        srcCar.variants.forEach((srcVar, idx) => {
            const v = info.variants[idx];
            assert.equal(v.name, srcVar.name);
            assert.equal(v.exShowroom, srcVar.ex_showroom_formatted);
            assert.equal(v.onRoadBengaluru, srcVar.on_road_karnataka_formatted);
            assert.equal(v.exShowroomInr, srcVar.ex_showroom_inr);
            assert.equal(v.onRoadInr, srcVar.on_road_karnataka_inr);
            assert.equal(v.rtoKarnatakaInr, srcVar.rto_karnataka_inr);
        });
    }
});

test("car-detail.js renders variant & type selector first and updates single price dynamically", () => {
    function makeElement(tag = "div") {
        const classes = new Set();
        const children = [];
        const listeners = new Map();
        const el = {
            tagName: tag.toUpperCase(),
            style: {},
            children,
            classList: {
                add: (...n) => n.forEach((c) => classes.add(c)),
                remove: (...n) => n.forEach((c) => classes.delete(c)),
                toggle: (c, force) => {
                    if (force === undefined) {
                        if (classes.has(c)) classes.delete(c);
                        else classes.add(c);
                    } else if (force) {
                        classes.add(c);
                    } else {
                        classes.delete(c);
                    }
                },
                contains: (c) => classes.has(c)
            },
            set className(val) {
                classes.clear();
                String(val).split(/\s+/).filter(Boolean).forEach((c) => classes.add(c));
            },
            setAttribute: () => {},
            addEventListener: (type, fn) => {
                if (!listeners.has(type)) listeners.set(type, []);
                listeners.get(type).push(fn);
            },
            click: () => {
                (listeners.get("click") || []).forEach((fn) => fn());
            },
            appendChild: (c) => {
                children.push(c);
                return c;
            },
            append: (...items) => children.push(...items),
            querySelector: () => null,
            querySelectorAll: (selector) => {
                if (selector === ".fuel-pill-btn") {
                    return children.filter((c) => c.classList.contains("fuel-pill-btn"));
                }
                return [];
            },
            set innerHTML(val) {
                if (val === "") children.length = 0;
            }
        };
        return el;
    }

    const ids = new Map([
        ["backToSlideshowLink", makeElement("a")],
        ["prevCarLink", makeElement("a")],
        ["nextCarLink", makeElement("a")],
        ["carHeroImage", makeElement("img")],
        ["carBrandLabel", makeElement("p")],
        ["carModelTitle", makeElement("h1")],
        ["fuelTypeBar", makeElement("div")],
        ["selectedVariantSummary", makeElement("p")],
        ["carExShowroom", makeElement("p")],
        ["carExShowroomNote", makeElement("p")],
        ["carOnRoad", makeElement("p")],
        ["mileageHeadingLabel", makeElement("p")],
        ["carMileageSummary", makeElement("p")],
        ["carEngine", makeElement("p")],
        ["carTransmission", makeElement("p")],
        ["carSeating", makeElement("p")],
        ["keyFeaturesSection", makeElement("article")],
        ["keyFeaturesList", makeElement("ul")],
        ["colorsGrid", makeElement("div")],
        ["variantsCount", makeElement("span")],
        ["variantsList", makeElement("div")]
    ]);

    const window = {
        location: { protocol: "https:", search: "?slug=mahindra-xev-9e" }
    };
    runInNewContext(carsDataSource, { window, encodeURIComponent });
    runInNewContext(carDetailsDataSource, { window });

    const document = {
        readyState: "complete",
        title: "",
        body: makeElement("body"),
        getElementById: (id) => ids.get(id),
        createElement: (tag) => makeElement(tag),
        addEventListener: () => {}
    };

    runInNewContext(carDetailSource, {
        window,
        document,
        URLSearchParams,
        fetch: async () => ({ ok: false }),
        encodeURIComponent
    });

    assert.equal(ids.get("carModelTitle").textContent, "XEV 9e");
    assert.equal(ids.get("carExShowroom").textContent, "₹21.90 Lakh");
    assert.equal(ids.get("carOnRoad").textContent, "₹25.33 Lakh");
    assert.equal(ids.get("carMileageSummary").textContent, "542 km");
    assert.equal(ids.get("mileageHeadingLabel").textContent, "Certified Battery Range");
    assert.equal(ids.get("colorsGrid").children.length, 8);
    assert.equal(ids.get("variantsList").children.length, 5);
    assert.equal(ids.get("fuelTypeBar").children.length, 3);
    assert.equal(ids.get("backToSlideshowLink").href, "/cars");
    assert.equal(ids.get("keyFeaturesSection").hidden, false);
    assert.ok(ids.get("keyFeaturesList").children.length >= 4);
    assert.equal(ids.get("keyFeaturesList").children[0].textContent, "Coast-to-coast triple 12.3-inch screens & 6 airbags");

    // Clicking the 5th variant updates single prices and range dynamically
    ids.get("variantsList").children[4].click();
    assert.equal(ids.get("carExShowroom").textContent, "₹31.25 Lakh");
    assert.equal(ids.get("carOnRoad").textContent, "₹37.83 Lakh");
    assert.equal(ids.get("carMileageSummary").textContent, "656 km");

    // Clicking Electric (79 kWh) filters to 3 models; clicking Electric (59 kWh) switches to 2 models and auto-updates single price
    ids.get("fuelTypeBar").children[2].click();
    assert.equal(ids.get("variantsList").children.length, 3);
    assert.equal(ids.get("carExShowroom").textContent, "₹31.25 Lakh");

    ids.get("fuelTypeBar").children[1].click();
    assert.equal(ids.get("variantsList").children.length, 2);
    assert.equal(ids.get("carExShowroom").textContent, "₹21.90 Lakh");
});

test("car-detail.js renders premium car key features, exact Karnataka RTO breakdown, and dynamic variant pricing", () => {
    function makeElement(tag = "div") {
        const classes = new Set();
        const children = [];
        const listeners = new Map();
        return {
            tagName: tag.toUpperCase(),
            style: {},
            hidden: false,
            children,
            classList: {
                add: (...n) => n.forEach((c) => classes.add(c)),
                remove: (...n) => n.forEach((c) => classes.delete(c)),
                toggle: (c, force) => {
                    if (force === undefined) {
                        if (classes.has(c)) classes.delete(c);
                        else classes.add(c);
                    } else if (force) {
                        classes.add(c);
                    } else {
                        classes.delete(c);
                    }
                },
                contains: (c) => classes.has(c)
            },
            set className(val) {
                classes.clear();
                String(val).split(/\s+/).filter(Boolean).forEach((c) => classes.add(c));
            },
            setAttribute: () => {},
            addEventListener: (type, fn) => {
                if (!listeners.has(type)) listeners.set(type, []);
                listeners.get(type).push(fn);
            },
            click: () => {
                (listeners.get("click") || []).forEach((fn) => fn());
            },
            appendChild: (c) => {
                children.push(c);
                return c;
            },
            append: (...items) => children.push(...items),
            querySelector: () => null,
            querySelectorAll: () => [],
            set innerHTML(val) {
                if (val === "") children.length = 0;
            }
        };
    }

    const ids = new Map([
        ["backToSlideshowLink", makeElement("a")],
        ["prevCarLink", makeElement("a")],
        ["nextCarLink", makeElement("a")],
        ["carHeroImage", makeElement("img")],
        ["carBrandLabel", makeElement("p")],
        ["carModelTitle", makeElement("h1")],
        ["fuelTypeBar", makeElement("div")],
        ["carExShowroom", makeElement("p")],
        ["carExShowroomNote", makeElement("p")],
        ["carOnRoad", makeElement("p")],
        ["carOnRoadNote", makeElement("p")],
        ["mileageHeadingLabel", makeElement("p")],
        ["carMileageSummary", makeElement("p")],
        ["carEngine", makeElement("p")],
        ["carTransmission", makeElement("p")],
        ["carSeating", makeElement("p")],
        ["keyFeaturesSection", makeElement("article")],
        ["keyFeaturesList", makeElement("ul")],
        ["colorsGrid", makeElement("div")],
        ["variantsCount", makeElement("span")],
        ["variantsList", makeElement("div")]
    ]);

    const window = {
        location: { protocol: "https:", search: "?slug=porsche-cayenne-suv-coupe-electric" }
    };
    runInNewContext(carsDataSource, { window, encodeURIComponent });
    runInNewContext(carDetailsDataSource, { window });

    const document = {
        readyState: "complete",
        title: "",
        body: makeElement("body"),
        getElementById: (id) => ids.get(id),
        createElement: (tag) => makeElement(tag),
        addEventListener: () => {}
    };

    runInNewContext(carDetailSource, {
        window,
        document,
        URLSearchParams,
        fetch: async () => ({ ok: false }),
        encodeURIComponent
    });

    assert.equal(ids.get("carBrandLabel").textContent, "Porsche");
    assert.equal(ids.get("keyFeaturesSection").hidden, false);
    assert.equal(ids.get("keyFeaturesList").children.length, 6);
    assert.match(ids.get("carOnRoadNote").textContent, /27,72,240 Karnataka RTO road tax/);

    // Selecting the Electric variant updates pricing and switches to Certified Battery Range
    ids.get("variantsList").children[2].click();
    assert.equal(ids.get("carExShowroom").textContent, "₹1.77 Cr");
    assert.equal(ids.get("carOnRoad").textContent, "₹2.04 Cr");
    assert.equal(ids.get("mileageHeadingLabel").textContent, "Certified Battery Range");
});

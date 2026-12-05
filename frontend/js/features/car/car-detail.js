(function () {
    "use strict";

    const CATALOG = Array.isArray(window.CARS_CATALOG) ? window.CARS_CATALOG : [];
    const DETAILS = window.CAR_DETAILS_BY_SLUG || {};

    function resolvePageHref(route, query) {
        if (typeof window.resolveAppHref === "function") {
            return window.resolveAppHref(route, query);
        }
        const suffix = query ? `?${query}` : "";
        if (window.location?.protocol === "file:" || window.location?.pathname?.includes("/pages/")) {
            const fileName = route === "/car" ? "car.html" : "slideshow.html";
            return `./${fileName}${suffix}`;
        }
        return `${route}${suffix}`;
    }

    function buildOfflinePlaceholder(car) {
        const safeName = car.name.replace(/[&<>"']/g, "");
        const svg = `
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 720">
                <rect width="1200" height="720" fill="#101010"/>
                <path d="M270 430 C320 350, 440 315, 610 315 C750 315, 860 355, 920 420 L950 455 L250 455 Z"
                    fill="none" stroke="rgba(255,255,255,0.28)" stroke-width="5"/>
                <circle cx="390" cy="465" r="46" fill="#14151a" stroke="rgba(255,255,255,0.35)" stroke-width="5"/>
                <circle cx="810" cy="465" r="46" fill="#14151a" stroke="rgba(255,255,255,0.35)" stroke-width="5"/>
                <text x="600" y="250" text-anchor="middle" fill="#ffffff" font-family="Inter,sans-serif" font-size="48" font-weight="700">${safeName}</text>
            </svg>
        `.trim();
        return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
    }

    const RESOLVED_CACHE_STORAGE_KEY = "group_cars_resolved_images_v1";

    function readResolvedHeroUrl(car) {
        try {
            if (typeof sessionStorage === "undefined") return null;
            const cache = JSON.parse(sessionStorage.getItem(RESOLVED_CACHE_STORAGE_KEY) || "{}");
            const cached = cache[`hero:${car.slug || car.name}`];
            return typeof cached === "string" && cached ? cached : null;
        } catch {
            return null;
        }
    }

    function persistResolvedHeroUrl(car, url) {
        try {
            if (typeof sessionStorage === "undefined") return;
            const cache = JSON.parse(sessionStorage.getItem(RESOLVED_CACHE_STORAGE_KEY) || "{}");
            cache[`hero:${car.slug || car.name}`] = url;
            sessionStorage.setItem(RESOLVED_CACHE_STORAGE_KEY, JSON.stringify(cache));
        } catch {
            // Ignore storage write failures
        }
    }

    async function fetchWikipediaImage(title, width = 960) {
        if (!title) return null;
        const url = `https://en.wikipedia.org/w/api.php?action=query&titles=${encodeURIComponent(title)}&prop=pageimages&pithumbsize=${width}&format=json&origin=*`;
        const response = await fetch(url);
        if (!response.ok) return null;
        const data = await response.json();
        const pages = data?.query?.pages;
        if (!pages) return null;
        const firstPage = Object.values(pages)[0];
        return firstPage?.thumbnail?.source || null;
    }

    async function fetchCommonsSearchImage(query, width = 960) {
        if (!query) return null;
        const url = `https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrnamespace=6&gsrsearch=${encodeURIComponent(query)}&gsrlimit=4&prop=imageinfo&iiprop=url&iiurlwidth=${width}&format=json&origin=*`;
        const response = await fetch(url);
        if (!response.ok) return null;
        const data = await response.json();
        const pages = data?.query?.pages;
        if (!pages) return null;
        for (const page of Object.values(pages)) {
            const info = page?.imageinfo?.[0];
            const candidate = info?.thumburl || info?.url;
            if (candidate && /\.(jpe?g|png|webp)(\?|$)/i.test(candidate)) {
                return candidate;
            }
        }
        return null;
    }

    function attachHeroImage(img, car, onReady) {
        img.alt = car.name;
        img.referrerPolicy = "no-referrer";
        img.decoding = "async";
        img.loading = "eager";
        img.fetchPriority = "high";

        let stage = 0;
        let settled = false;
        const handleLoad = () => {
            if (settled) return;
            settled = true;
            img.classList.add("loaded");
            if (stage > 0) {
                persistResolvedHeroUrl(car, img.currentSrc || img.src);
            }
            if (onReady) onReady();
        };

        img.addEventListener("load", handleLoad);

        img.addEventListener("error", async () => {
            stage += 1;
            if (stage === 1 && car.fallbackImage && img.src !== car.fallbackImage) {
                img.src = car.fallbackImage;
                return;
            }
            if (stage === 2) {
                try {
                    const wikiUrl = await fetchWikipediaImage(car.wikiTitle);
                    if (wikiUrl) {
                        img.src = wikiUrl;
                        return;
                    }
                } catch {
                    // Continue
                }
                try {
                    const commonsUrl = await fetchCommonsSearchImage(car.searchQuery || car.name);
                    if (commonsUrl) {
                        img.src = commonsUrl;
                        return;
                    }
                } catch {
                    // Continue
                }
            }
            img.src = buildOfflinePlaceholder(car);
        });

        img.src = readResolvedHeroUrl(car) || car.image;
        if (img.complete && img.naturalWidth > 0) {
            handleLoad();
        }
    }

    function renderColors(colors) {
        const grid = document.getElementById("colorsGrid");
        grid.innerHTML = "";

        if (!Array.isArray(colors) || colors.length === 0) {
            return;
        }

        colors.forEach((color, idx) => {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = `color-swatch-btn${idx === 0 ? " is-selected" : ""}`;
            btn.setAttribute("role", "radio");
            btn.setAttribute("aria-checked", String(idx === 0));

            const dot = document.createElement("span");
            dot.className = "swatch-dot";
            if (color.roofHex) {
                dot.style.background = `linear-gradient(135deg, ${color.roofHex} 48%, ${color.hex} 52%)`;
            } else {
                dot.style.background = color.hex;
            }

            const label = document.createElement("span");
            label.textContent = color.name;

            btn.append(dot, label);
            btn.addEventListener("click", () => {
                grid.querySelectorAll(".color-swatch-btn").forEach((el) => {
                    el.classList.remove("is-selected");
                    el.setAttribute("aria-checked", "false");
                });
                btn.classList.add("is-selected");
                btn.setAttribute("aria-checked", "true");
            });

            grid.appendChild(btn);
        });
    }

    function pulseElement(el) {
        if (!el || !el.classList) return;
        el.classList.remove("is-price-updating");
        void el.offsetWidth;
        el.classList.add("is-price-updating");
    }

    function formatInr(amount) {
        if (typeof amount !== "number" || !Number.isFinite(amount)) return "";
        return `₹${amount.toLocaleString("en-IN")}`;
    }

    function applySelectedVariant(car, info, variant) {
        if (!variant) return;

        const summaryEl = document.getElementById("selectedVariantSummary");
        const exShowroomEl = document.getElementById("carExShowroom");
        const exShowroomNoteEl = document.getElementById("carExShowroomNote");
        const onRoadEl = document.getElementById("carOnRoad");
        const onRoadNoteEl = document.getElementById("carOnRoadNote");
        const mileageHeadingEl = document.getElementById("mileageHeadingLabel");
        const mileageSummaryEl = document.getElementById("carMileageSummary");
        const engineEl = document.getElementById("carEngine");
        const transEl = document.getElementById("carTransmission");
        const seatingEl = document.getElementById("carSeating");

        if (summaryEl) {
            summaryEl.textContent = `${variant.name} · ${variant.fuel} · ${variant.transmission}`;
        }
        if (exShowroomEl) {
            exShowroomEl.textContent = variant.exShowroom || "Check dealer";
            pulseElement(exShowroomEl);
        }
        if (exShowroomNoteEl) {
            const exactEx = formatInr(variant.exShowroomInr);
            exShowroomNoteEl.textContent = exactEx
                ? `Ex-showroom price (${exactEx}) for ${car.model} ${variant.name} (${variant.fuel})`
                : `Ex-showroom price for ${car.model} ${variant.name} (${variant.fuel})`;
        }
        if (onRoadEl) {
            onRoadEl.textContent = variant.onRoadBengaluru || "Varies by RTO";
            pulseElement(onRoadEl);
        }
        if (onRoadNoteEl) {
            const exactOnRoad = formatInr(variant.onRoadInr);
            const exactRto = formatInr(variant.rtoKarnatakaInr);
            if (exactOnRoad && exactRto) {
                onRoadNoteEl.textContent = `Karnataka (Bengaluru) on-road · ${exactOnRoad} (includes ${exactRto} Karnataka RTO road tax)`;
            } else if (exactOnRoad) {
                onRoadNoteEl.textContent = `Karnataka (Bengaluru) on-road · ${exactOnRoad} (includes estimated RTO road tax & insurance)`;
            } else {
                onRoadNoteEl.textContent = "Includes estimated Karnataka RTO road tax & comprehensive insurance";
            }
        }

        const isElectric = car.category === "EV" || /^Electric/i.test(variant.fuel || "");
        if (mileageHeadingEl) {
            mileageHeadingEl.textContent = isElectric ? "Certified Battery Range" : "Certified Mileage (ARAI)";
        }
        if (mileageSummaryEl) {
            mileageSummaryEl.textContent = variant.mileage || "—";
        }
        if (engineEl) {
            engineEl.textContent = variant.engine || info.powertrain || "—";
        }
        if (transEl) {
            transEl.textContent = variant.transmission || "—";
        }
        if (seatingEl) {
            seatingEl.textContent = info.seating || "5 Seater";
        }
        renderKeyFeatures(info, variant);
    }

    function renderKeyFeatures(info, selectedVariant) {
        const featuresSection = document.getElementById("keyFeaturesSection");
        const featuresList = document.getElementById("keyFeaturesList");
        if (!featuresSection || !featuresList) return;

        const curatedFeatures = Array.isArray(info.keyFeatures) && info.keyFeatures.length > 0
            ? info.keyFeatures
            : null;
        const variantFeatures = Array.isArray(info.variants)
            ? Array.from(new Set([
                selectedVariant?.highlight,
                ...info.variants.map((item) => item?.highlight)
            ].filter(Boolean)))
            : [];
        const features = curatedFeatures || variantFeatures;

        featuresList.innerHTML = "";
        if (features.length > 0) {
            features.forEach((feature) => {
                const li = document.createElement("li");
                li.textContent = feature;
                featuresList.appendChild(li);
            });
            featuresSection.hidden = false;
        } else {
            featuresSection.hidden = true;
        }
    }

    function renderVariantSelector(car, info) {
        const variants = Array.isArray(info.variants) ? info.variants : [];
        const fuelBar = document.getElementById("fuelTypeBar");
        const list = document.getElementById("variantsList");
        const countEl = document.getElementById("variantsCount");
        list.innerHTML = "";
        if (fuelBar) fuelBar.innerHTML = "";

        if (variants.length === 0) {
            if (countEl) countEl.textContent = "";
            renderKeyFeatures(info);
            return;
        }

        const uniqueFuels = Array.from(new Set(variants.map((v) => v.fuel).filter(Boolean)));
        let activeFuel = uniqueFuels.length > 1 ? "All" : (uniqueFuels[0] || "All");
        let selectedVariant = variants[0];

        function renderVariantPills() {
            const visibleVariants = activeFuel === "All"
                ? variants
                : variants.filter((v) => v.fuel === activeFuel);

            if (!visibleVariants.includes(selectedVariant)) {
                selectedVariant = visibleVariants[0];
            }

            if (countEl) {
                countEl.textContent = activeFuel === "All"
                    ? `${variants.length} models · ${uniqueFuels.length} ${uniqueFuels.length === 1 ? "type" : "types"}`
                    : `${visibleVariants.length} ${activeFuel} ${visibleVariants.length === 1 ? "model" : "models"}`;
            }

            list.innerHTML = "";
            visibleVariants.forEach((variant) => {
                const isSelected = variant === selectedVariant;
                const btn = document.createElement("button");
                btn.type = "button";
                btn.className = `variant-pill-btn${isSelected ? " is-active" : ""}`;
                btn.setAttribute("role", "radio");
                btn.setAttribute("aria-checked", String(isSelected));

                const nameSpan = document.createElement("span");
                nameSpan.className = "variant-pill-name";
                nameSpan.textContent = variant.name;

                const metaSpan = document.createElement("span");
                metaSpan.className = "variant-pill-meta";
                metaSpan.textContent = `${variant.fuel} · ${variant.transmission}`;

                btn.append(nameSpan, metaSpan);
                btn.addEventListener("click", () => {
                    selectedVariant = variant;
                    renderVariantPills();
                    applySelectedVariant(car, info, selectedVariant);
                });
                list.appendChild(btn);
            });
        }

        if (fuelBar) {
            const filterLabels = uniqueFuels.length > 1 ? ["All", ...uniqueFuels] : uniqueFuels;
            filterLabels.forEach((fuelLabel) => {
                const pill = document.createElement("button");
                pill.type = "button";
                pill.className = `fuel-pill-btn${fuelLabel === activeFuel ? " is-active" : ""}`;
                pill.setAttribute("role", "tab");
                pill.setAttribute("aria-selected", String(fuelLabel === activeFuel));
                pill.textContent = fuelLabel;
                pill.addEventListener("click", () => {
                    activeFuel = fuelLabel;
                    fuelBar.querySelectorAll(".fuel-pill-btn").forEach((el) => {
                        const match = el === pill;
                        el.classList.toggle("is-active", match);
                        el.setAttribute("aria-selected", String(match));
                    });
                    renderVariantPills();
                    applySelectedVariant(car, info, selectedVariant);
                });
                fuelBar.appendChild(pill);
            });
        }

        renderVariantPills();
        applySelectedVariant(car, info, selectedVariant);
    }

    function initScrollReveal() {
        const rows = typeof document.querySelectorAll === "function"
            ? Array.from(document.querySelectorAll(".reveal-row"))
            : [];
        if (rows.length === 0) return;

        if (typeof IntersectionObserver !== "function") {
            rows.forEach((row) => row.classList.add("is-revealed"));
            return;
        }

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("is-revealed");
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.14, rootMargin: "0px 0px -40px 0px" }
        );

        rows.forEach((row) => observer.observe(row));
    }

    function initHeroParallax() {
        if (typeof window.addEventListener !== "function" || typeof requestAnimationFrame !== "function") {
            return;
        }
        const media = typeof document.querySelector === "function"
            ? document.querySelector(".car-hero-media")
            : null;
        if (!media) return;

        let ticking = false;
        window.addEventListener("scroll", () => {
            if (ticking) return;
            ticking = true;
            requestAnimationFrame(() => {
                const y = Math.max(0, window.scrollY || 0);
                const progress = Math.min(1, y / 420);
                media.style.transform = `translate3d(0, ${(y * 0.14).toFixed(1)}px, 0) scale(${(1 - progress * 0.06).toFixed(3)})`;
                media.style.opacity = String((1 - progress * 0.45).toFixed(3));
                ticking = false;
            });
        }, { passive: true });
    }

    function init() {
        if (CATALOG.length === 0) return;

        const params = new URLSearchParams(window.location.search);
        const requestedSlug = params.get("slug");
        let index = CATALOG.findIndex((item) => item.slug === requestedSlug);
        if (index === -1) index = 0;

        const car = CATALOG[index];
        const info = DETAILS[car.slug] || {};

        document.body.setAttribute("data-category", car.category);
        document.title = `${car.name} — Specs, Price & Mileage | Group Cars`;

        document.getElementById("backToSlideshowLink").href = resolvePageHref("/cars");

        const prevCar = CATALOG[(index - 1 + CATALOG.length) % CATALOG.length];
        const nextCar = CATALOG[(index + 1) % CATALOG.length];
        const prevLink = document.getElementById("prevCarLink");
        const nextLink = document.getElementById("nextCarLink");
        prevLink.href = resolvePageHref("/car", `slug=${encodeURIComponent(prevCar.slug)}`);
        prevLink.textContent = `← ${prevCar.model}`;
        nextLink.href = resolvePageHref("/car", `slug=${encodeURIComponent(nextCar.slug)}`);
        nextLink.textContent = `${nextCar.model} →`;

        attachHeroImage(document.getElementById("carHeroImage"), car, () => {
            if (typeof Image !== "function") return;
            [nextCar, prevCar].forEach((adjacentCar) => {
                const pre = new Image();
                pre.referrerPolicy = "no-referrer";
                pre.decoding = "async";
                pre.src = readResolvedHeroUrl(adjacentCar) || adjacentCar.image;
            });
        });

        document.getElementById("carBrandLabel").textContent = car.brand;
        document.getElementById("carModelTitle").textContent = car.model;

        renderVariantSelector(car, info);
        renderColors(info.colors);
        initScrollReveal();
        initHeroParallax();
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init, { once: true });
    } else {
        init();
    }
})();

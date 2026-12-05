(function () {
    "use strict";

    const CATALOG = Array.isArray(window.CARS_CATALOG) ? window.CARS_CATALOG : [];

    const RESOLVED_CACHE_STORAGE_KEY = "group_cars_resolved_images_v1";
    const resolvedUrlCache = new Map();
    const apiLookupInFlight = new Map();

    try {
        if (typeof sessionStorage !== "undefined") {
            const raw = sessionStorage.getItem(RESOLVED_CACHE_STORAGE_KEY);
            if (raw) {
                const parsed = JSON.parse(raw);
                if (parsed && typeof parsed === "object") {
                    Object.entries(parsed).forEach(([key, val]) => {
                        if (typeof val === "string" && val) {
                            resolvedUrlCache.set(key, val);
                        }
                    });
                }
            }
        }
    } catch {
        // Ignore storage read failures
    }

    function persistResolvedImageUrl(cacheKey, url) {
        try {
            if (typeof sessionStorage === "undefined") return;
            const current = JSON.parse(sessionStorage.getItem(RESOLVED_CACHE_STORAGE_KEY) || "{}");
            current[cacheKey] = url;
            sessionStorage.setItem(RESOLVED_CACHE_STORAGE_KEY, JSON.stringify(current));
        } catch {
            // Ignore storage write failures
        }
    }

    const state = {
        activeCategory: "All",
        slides: [...CATALOG],
        currentIndex: 0,
        intervalMs: 4500,
        elapsedMs: 0,
        lastTickMs: null,
        rafId: null,
        heroInitialSettled: false,
        gridWarmupToken: 0,
        pendingThumbWarmups: []
    };

    const dom = {
        body: document.body,
        categoryBarWrap: document.getElementById("categoryBarWrap"),
        categoryPillIndicator: document.getElementById("categoryPillIndicator"),
        categoryBar: document.getElementById("categoryBar"),
        stageWrapper: document.getElementById("stageWrapper"),
        stageViewport: document.getElementById("stageViewport"),
        stageTrack: document.getElementById("stageTrack"),
        prevBtn: document.getElementById("prevBtn"),
        nextBtn: document.getElementById("nextBtn"),
        carCaption: document.getElementById("carCaption"),
        carBrand: document.getElementById("carBrand"),
        carTitle: document.getElementById("carTitle"),
        filmstripTrack: document.getElementById("filmstripTrack"),
        filmstripCount: document.getElementById("filmstripCount")
    };

    /**
     * Generates a clean inline SVG fallback card if all online sources fail.
     */
    function buildOfflinePlaceholder(car) {
        const safeName = car.name.replace(/[&<>"']/g, "");
        const safeCat = car.category.replace(/[&<>"']/g, "");
        const svg = `
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 720">
                <defs>
                    <radialGradient id="g" cx="50%" cy="45%" r="65%">
                        <stop offset="0%" stop-color="#282b33"/>
                        <stop offset="100%" stop-color="#111216"/>
                    </radialGradient>
                </defs>
                <rect width="1200" height="720" fill="url(#g)"/>
                <path d="M270 430 C320 350, 440 315, 610 315 C750 315, 860 355, 920 420 L950 455 L250 455 Z"
                    fill="none" stroke="rgba(255,255,255,0.28)" stroke-width="5"/>
                <circle cx="390" cy="465" r="46" fill="#14151a" stroke="rgba(255,255,255,0.35)" stroke-width="5"/>
                <circle cx="810" cy="465" r="46" fill="#14151a" stroke="rgba(255,255,255,0.35)" stroke-width="5"/>
                <text x="600" y="210" text-anchor="middle" fill="rgba(255,255,255,0.55)" font-family="Inter,sans-serif" font-size="24" letter-spacing="6">${safeCat.toUpperCase()}</text>
                <text x="600" y="260" text-anchor="middle" fill="#ffffff" font-family="Inter,sans-serif" font-size="48" font-weight="700">${safeName}</text>
            </svg>
        `.trim();
        return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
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

    async function resolveDynamicOnlineImage(car, width = 960) {
        const lookupKey = `${width}:${car.name}`;
        if (apiLookupInFlight.has(lookupKey)) {
            return apiLookupInFlight.get(lookupKey);
        }

        const promise = (async () => {
            try {
                const wikiImg = await fetchWikipediaImage(car.wikiTitle, width);
                if (wikiImg) return wikiImg;
            } catch {
                // Fall through to Commons search
            }

            try {
                const commonsImg = await fetchCommonsSearchImage(car.searchQuery || car.name, width);
                if (commonsImg) return commonsImg;
            } catch {
                // Fall through to SVG placeholder
            }

            return buildOfflinePlaceholder(car);
        })();

        apiLookupInFlight.set(lookupKey, promise);
        return promise;
    }

    function getVariantImageConfig(car, variant) {
        if (variant === "thumb") {
            return {
                width: 500,
                cacheKey: `thumb:${car.slug || car.name}`,
                primary: car.thumbImage || car.image,
                fallback: car.thumbFallbackImage || car.fallbackImage
            };
        }
        return {
            width: 960,
            cacheKey: `hero:${car.slug || car.name}`,
            primary: car.image,
            fallback: car.fallbackImage
        };
    }

    /**
     * Attaches an image with multi-tier online fallback and completion callback.
     */
    function attachCarImage(img, car, options) {
        const config = typeof options === "function"
            ? { variant: "hero", onReady: options }
            : (options || {});
        const variant = config.variant || "hero";
        const onReady = config.onReady;
        const { width, cacheKey, primary, fallback } = getVariantImageConfig(car, variant);

        img.alt = `${car.name} (${car.category})`;
        img.referrerPolicy = "no-referrer";
        img.decoding = "async";

        let stage = 0;
        let settled = false;
        const cached = resolvedUrlCache.get(cacheKey);

        const notifyReady = (src) => {
            if (settled) return;
            settled = true;
            if (onReady) onReady(src);
        };

        const handleLoad = () => {
            img.classList.add("loaded");
            const finalSrc = img.currentSrc || img.src;
            resolvedUrlCache.set(cacheKey, finalSrc);
            if (stage > 0) {
                persistResolvedImageUrl(cacheKey, finalSrc);
            }
            notifyReady(finalSrc);
        };

        const handleError = async () => {
            stage += 1;
            if (stage === 1 && fallback && img.src !== fallback) {
                img.src = fallback;
                return;
            }
            if (stage <= 2) {
                const dynamicUrl = await resolveDynamicOnlineImage(car, width);
                if (dynamicUrl && img.src !== dynamicUrl) {
                    img.src = dynamicUrl;
                    return;
                }
            }
            img.removeEventListener("error", handleError);
            const placeholder = buildOfflinePlaceholder(car);
            img.src = placeholder;
            img.classList.add("loaded");
            notifyReady(placeholder);
        };

        img.addEventListener("load", handleLoad);
        img.addEventListener("error", handleError);
        img.src = cached || primary;

        if (img.complete && img.naturalWidth > 0) {
            handleLoad();
        }
    }

    function buildCarDetailHref(car) {
        const slugQuery = `slug=${encodeURIComponent(car.slug)}`;
        if (typeof window.resolveAppHref === "function") {
            return window.resolveAppHref("/car", slugQuery);
        }
        if (window.location?.protocol === "file:" || window.location?.pathname?.includes("/pages/")) {
            return `./car.html?${slugQuery}`;
        }
        return `/car?${slugQuery}`;
    }

    function navigateToCarDetails(car) {
        if (!car) return;
        window.location.href = buildCarDetailHref(car);
    }

    function getCategories() {
        const counts = new Map();
        for (const car of CATALOG) {
            counts.set(car.category, (counts.get(car.category) || 0) + 1);
        }
        return [
            { name: "All", count: CATALOG.length },
            ...Array.from(counts.entries()).map(([name, count]) => ({ name, count }))
        ];
    }

    function scrollCategoryForSelection(wrap, activePill, direction) {
        if (typeof wrap.scrollTo !== "function" || typeof wrap.clientWidth !== "number") return;
        const maxScroll = Math.max(0, (wrap.scrollWidth || 0) - wrap.clientWidth);
        if (maxScroll <= 0) return;

        let targetLeft;
        if (direction > 0) {
            // Moving right: keep selected pill around left-third to reveal right-side options
            targetLeft = activePill.offsetLeft - wrap.clientWidth * 0.28;
        } else if (direction < 0) {
            // Moving left: keep selected pill around right-third to reveal left-side options
            targetLeft = activePill.offsetLeft + activePill.offsetWidth - wrap.clientWidth * 0.72;
        } else {
            targetLeft = activePill.offsetLeft - (wrap.clientWidth - activePill.offsetWidth) / 2;
        }

        const clampedLeft = Math.max(0, Math.min(maxScroll, targetLeft));
        wrap.scrollTo({ left: clampedLeft, behavior: "smooth" });
    }

    function syncCategoryIndicator(direction = 0) {
        const indicator = dom.categoryPillIndicator;
        const wrap = dom.categoryBarWrap;
        if (!indicator || !wrap) return;

        const pills = Array.from(dom.categoryBar.children);
        const activePill = pills.find((btn) => btn.dataset.category === state.activeCategory);
        if (!activePill || typeof activePill.offsetWidth !== "number" || activePill.offsetWidth === 0) {
            return;
        }

        wrap.classList.add("has-indicator");
        indicator.style.width = `${activePill.offsetWidth}px`;
        indicator.style.height = `${activePill.offsetHeight}px`;
        indicator.style.transform = `translate3d(${activePill.offsetLeft}px, ${activePill.offsetTop}px, 0)`;

        scrollCategoryForSelection(wrap, activePill, direction);
    }

    function updateCategorySelection(direction = 0) {
        const pills = Array.from(dom.categoryBar.children);
        pills.forEach((btn) => {
            const isActive = btn.dataset.category === state.activeCategory;
            btn.classList.toggle("active", isActive);
            btn.setAttribute("aria-selected", String(isActive));
        });
        if (typeof requestAnimationFrame === "function") {
            requestAnimationFrame(() => syncCategoryIndicator(direction));
        }
    }

    function renderCategoryBar() {
        const categories = getCategories();
        dom.categoryBar.innerHTML = "";

        categories.forEach((cat) => {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.dataset.category = cat.name;
            btn.className = `category-pill${state.activeCategory === cat.name ? " active" : ""}`;
            btn.setAttribute("role", "tab");
            btn.setAttribute("aria-selected", String(state.activeCategory === cat.name));
            btn.innerHTML = `<span>${cat.name}</span><span class="category-pill-count">${cat.count}</span>`;
            btn.addEventListener("click", () => selectCategory(cat.name));
            dom.categoryBar.appendChild(btn);
        });

        updateCategorySelection();
    }

    function markInitialHeroSettled() {
        if (state.heroInitialSettled) return;
        state.heroInitialSettled = true;
        warmPendingThumbnails(state.gridWarmupToken);
    }

    function warmPendingThumbnails(token) {
        if (!state.heroInitialSettled || state.gridWarmupToken !== token) return;
        if (typeof setTimeout !== "function") return;

        const batch = [];
        while (state.pendingThumbWarmups.length > 0 && batch.length < 4) {
            const item = state.pendingThumbWarmups.shift();
            if (item && !item.settled) {
                batch.push(item);
            }
        }
        if (batch.length === 0) return;

        let remaining = batch.length;
        let advanced = false;
        const scheduleNext = () => {
            if (advanced || state.gridWarmupToken !== token) return;
            advanced = true;
            setTimeout(() => warmPendingThumbnails(token), 40);
        };

        batch.forEach((item) => {
            item.img.loading = "eager";
            item.onSettled = () => {
                remaining -= 1;
                if (remaining <= 0) {
                    scheduleNext();
                }
            };
            if (item.settled) {
                item.onSettled();
            }
        });

        setTimeout(scheduleNext, 450);
    }

    function renderSlideshow() {
        dom.stageTrack.innerHTML = "";
        state.slides = [...CATALOG];
        const total = state.slides.length;

        state.slides.forEach((car, index) => {
            const card = document.createElement("article");
            card.className = "slide-card is-loading";
            card.dataset.index = String(index);

            const media = document.createElement("div");
            media.className = "slide-media";

            const img = document.createElement("img");
            img.loading = (index <= 2 || index === total - 1) ? "eager" : "lazy";
            img.fetchPriority = index === 0 ? "high" : "auto";
            attachCarImage(img, car, {
                variant: "hero",
                onReady: () => {
                    card.classList.remove("is-loading");
                    if (index === 0) {
                        markInitialHeroSettled();
                    }
                }
            });

            media.appendChild(img);
            card.appendChild(media);

            card.addEventListener("click", () => {
                if (index !== state.currentIndex) {
                    goToSlide(index);
                } else {
                    navigateToCarDetails(car);
                }
            });

            dom.stageTrack.appendChild(card);
        });

        if (typeof setTimeout === "function") {
            setTimeout(markInitialHeroSettled, 250);
        }

        syncSlidePositions();
    }

    function renderProductGrid() {
        const products = state.activeCategory === "All"
            ? CATALOG
            : CATALOG.filter((car) => car.category === state.activeCategory);

        dom.filmstripTrack.innerHTML = "";
        state.gridWarmupToken += 1;
        const token = state.gridWarmupToken;
        state.pendingThumbWarmups = [];

        products.forEach((car, index) => {
            const cardBtn = document.createElement("button");
            cardBtn.type = "button";
            cardBtn.className = "thumb-btn";
            cardBtn.style.animationDelay = `${Math.min(index, 10) * 32}ms`;

            const thumbMedia = document.createElement("div");
            thumbMedia.className = "thumb-media";
            const thumbImg = document.createElement("img");
            const isAboveFold = index < 8;
            thumbImg.loading = isAboveFold ? "eager" : "lazy";
            thumbImg.fetchPriority = "low";

            const warmupEntry = isAboveFold
                ? null
                : { img: thumbImg, settled: false, onSettled: null };

            attachCarImage(thumbImg, car, {
                variant: "thumb",
                onReady: () => {
                    if (warmupEntry) {
                        warmupEntry.settled = true;
                        warmupEntry.onSettled?.();
                    }
                }
            });
            if (warmupEntry) {
                state.pendingThumbWarmups.push(warmupEntry);
            }
            thumbMedia.appendChild(thumbImg);

            const thumbCaption = document.createElement("div");
            thumbCaption.className = "thumb-caption";

            const thumbMeta = document.createElement("span");
            thumbMeta.className = "thumb-meta";
            thumbMeta.textContent = car.brand;

            const thumbLabel = document.createElement("span");
            thumbLabel.className = "thumb-label";
            thumbLabel.textContent = car.model;

            thumbCaption.append(thumbMeta, thumbLabel);
            cardBtn.append(thumbMedia, thumbCaption);
            cardBtn.addEventListener("click", () => navigateToCarDetails(car));
            dom.filmstripTrack.appendChild(cardBtn);
        });

        dom.filmstripCount.textContent = `Showing ${products.length} car${products.length === 1 ? "" : "s"}`;
        warmPendingThumbnails(token);
    }

    function computeCircularOffset(index, current, total) {
        if (total <= 1) return 0;
        let diff = index - current;
        const half = total / 2;
        if (diff > half) diff -= total;
        if (diff < -half) diff += total;
        return diff;
    }

    function triggerCaptionAnimation(car) {
        dom.stageWrapper.setAttribute("data-category", car.category);
        dom.carBrand.textContent = car.brand;
        dom.carTitle.textContent = car.model;

        dom.carCaption.classList.remove("is-animating");
        void dom.carCaption.offsetWidth;
        dom.carCaption.classList.add("is-animating");
    }

    function syncSlidePositions() {
        const total = state.slides.length;
        if (total === 0) return;

        const cards = dom.stageTrack.querySelectorAll(".slide-card");
        cards.forEach((card, index) => {
            card.classList.remove("is-active", "is-prev", "is-next", "is-hidden-left", "is-hidden-right");

            const offset = computeCircularOffset(index, state.currentIndex, total);
            const img = card.querySelector("img");
            if (img && (offset === 0 || offset === 1 || offset === 2 || offset === -1)) {
                img.loading = "eager";
                img.fetchPriority = offset === 0 ? "high" : "auto";
            }

            if (offset === 0) {
                card.classList.add("is-active");
                // Restart Ken Burns drift cleanly for each newly active slide
                if (img && img.classList.contains("loaded")) {
                    img.style.animation = "none";
                    void img.offsetWidth;
                    img.style.animation = "";
                }
            } else if (offset === -1) {
                card.classList.add("is-prev");
            } else if (offset === 1) {
                card.classList.add("is-next");
            } else if (offset < -1) {
                card.classList.add("is-hidden-left");
            } else {
                card.classList.add("is-hidden-right");
            }
        });

        const currentCar = state.slides[state.currentIndex];
        triggerCaptionAnimation(currentCar);
    }

    function goToSlide(index) {
        const total = state.slides.length;
        if (total === 0) return;
        state.currentIndex = ((index % total) + total) % total;
        state.elapsedMs = 0;
        syncSlidePositions();
    }

    function nextSlide() {
        goToSlide(state.currentIndex + 1);
    }

    function prevSlide() {
        goToSlide(state.currentIndex - 1);
    }

    function selectCategory(categoryName) {
        if (state.activeCategory === categoryName) return;
        const pills = Array.from(dom.categoryBar.children);
        const prevIndex = pills.findIndex((btn) => btn.dataset.category === state.activeCategory);
        const nextIndex = pills.findIndex((btn) => btn.dataset.category === categoryName);
        const direction = prevIndex !== -1 && nextIndex !== -1 ? Math.sign(nextIndex - prevIndex) : 0;

        state.activeCategory = categoryName;
        updateCategorySelection(direction);
        renderProductGrid();
    }

    function tickPlayback(now) {
        if (state.slides.length > 1) {
            if (state.lastTickMs === null) {
                state.lastTickMs = now;
            }
            const delta = now - state.lastTickMs;
            state.lastTickMs = now;
            state.elapsedMs += delta;

            if (state.elapsedMs >= state.intervalMs) {
                state.elapsedMs = 0;
                nextSlide();
            }
        }
        state.rafId = requestAnimationFrame(tickPlayback);
    }

    function bindEvents() {
        dom.prevBtn.addEventListener("click", prevSlide);
        dom.nextBtn.addEventListener("click", nextSlide);

        dom.carCaption.addEventListener("click", () => {
            navigateToCarDetails(state.slides[state.currentIndex]);
        });

        dom.carCaption.addEventListener("keydown", (event) => {
            if (event.key === "Enter" || event.code === "Space") {
                event.preventDefault();
                navigateToCarDetails(state.slides[state.currentIndex]);
            }
        });

        document.addEventListener("keydown", (event) => {
            const tag = event.target?.tagName;
            if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;

            if (event.key === "ArrowRight") {
                event.preventDefault();
                nextSlide();
            } else if (event.key === "ArrowLeft") {
                event.preventDefault();
                prevSlide();
            }
        });

        if (typeof window.addEventListener === "function") {
            window.addEventListener("resize", () => syncCategoryIndicator(0), { passive: true });
        }

        // Touch / pointer swipe support
        let touchStartX = null;
        dom.stageViewport.addEventListener("touchstart", (event) => {
            touchStartX = event.touches[0]?.clientX ?? null;
        }, { passive: true });

        dom.stageViewport.addEventListener("touchend", (event) => {
            if (touchStartX === null) return;
            const endX = event.changedTouches[0]?.clientX ?? touchStartX;
            const diff = endX - touchStartX;
            touchStartX = null;
            if (Math.abs(diff) > 45) {
                if (diff < 0) nextSlide();
                else prevSlide();
            }
        }, { passive: true });
    }

    function renderHeroGreeting() {
        const greetingEl = typeof document.getElementById === "function"
            ? document.getElementById("heroGreeting")
            : null;
        const nameEl = typeof document.getElementById === "function"
            ? document.getElementById("heroGreetingName")
            : null;
        if (!greetingEl || !nameEl || typeof localStorage === "undefined") return;

        let storedUser = null;
        try {
            storedUser = JSON.parse(localStorage.getItem("user") || "null");
        } catch {
            storedUser = null;
        }

        const isAuthenticated = Boolean(
            storedUser && typeof storedUser === "object" && !Array.isArray(storedUser)
        );
        if (!isAuthenticated) {
            greetingEl.hidden = true;
            return;
        }

        const rawUsername = typeof storedUser.username === "string"
            ? storedUser.username.trim()
            : "";
        nameEl.textContent = rawUsername || "User";
        greetingEl.hidden = false;
    }

    function init() {
        renderHeroGreeting();
        if (CATALOG.length === 0) return;
        renderSlideshow();
        renderCategoryBar();
        renderProductGrid();
        bindEvents();
        state.lastTickMs = performance.now();
        state.rafId = requestAnimationFrame(tickPlayback);
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init, { once: true });
    } else {
        init();
    }
})();

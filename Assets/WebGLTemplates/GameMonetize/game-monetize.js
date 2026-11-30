(() => {
    const gameId = {{{ JSON.stringify(GAME_MONETIZE_ID || "") }}};
    const minimumIntervalMs = 180000;
    let ready = false;
    let paused = false;
    let nextAdAt = 0;
    let pending = false;
    let requests = 0;
    let starts = 0;
    let finishes = 0;
    let sdkLoaded = false;
    let loadFailed = false;
    let requestFailed = false;
    let instance;
    let canvas;

    function getSdk() {
        return typeof sdk !== "undefined" ? sdk : window.sdk;
    }

    function requestAdWhenReady() {
        const now = performance.now();
        const adSdk = getSdk();
        if (!pending || !(ready || sdkLoaded) || !instance || paused || now < nextAdAt ||
            typeof adSdk?.showBanner !== "function") {
            return;
        }

        pending = false;
        nextAdAt = now + minimumIntervalMs;
        requests++;
        requestFailed = false;
        try {
            adSdk.showBanner();
        } catch (error) {
            requestFailed = true;
            nextAdAt = now;
            console.warn("GameMonetize could not start an ad.", error);
        }
    }

    window.cozyGameMonetize = {
        attach(unityInstance, gameCanvas) {
            instance = unityInstance;
            canvas = gameCanvas;
            requestAdWhenReady();
        },
        showInterstitial() {
            if (!gameId.trim() || loadFailed || paused || performance.now() < nextAdAt) {
                return;
            }

            pending = true;
            requestAdWhenReady();
        },
        getAdStatus() {
            return {
                configured: Boolean(gameId.trim()), sdkLoaded, ready,
                apiAvailable: typeof getSdk()?.showBanner === "function",
                pending, loadFailed, requestFailed, requests, starts, finishes
            };
        }
    };

    if (!gameId.trim()) {
        return;
    }

    window.SDK_OPTIONS = {
        gameId: gameId.trim(),
        onEvent(event) {
            switch (event.name) {
                case "SDK_READY":
                    ready = true;
                    requestAdWhenReady();
                    break;
                case "SDK_GAME_PAUSE":
                    if (instance && !paused) {
                        paused = true;
                        starts++;
                        canvas.inert = true;
                        instance.SendMessage("CozyGameMonetize", "PauseForAd");
                    }
                    break;
                case "SDK_GAME_START":
                    if (paused) {
                        paused = false;
                        finishes++;
                        canvas.inert = false;
                        instance.SendMessage("CozyGameMonetize", "ResumeAfterAd");
                    }
                    break;
            }
        }
    };
    const script = document.createElement("script");
    script.id = "gamemonetize-sdk";
    script.src = "https://api.gamemonetize.com/sdk.js";
    script.async = true;
    script.onload = () => {
        sdkLoaded = true;
        requestAdWhenReady();
    };
    script.onerror = () => {
        loadFailed = true;
        pending = false;
    };
    document.head.appendChild(script);
})();

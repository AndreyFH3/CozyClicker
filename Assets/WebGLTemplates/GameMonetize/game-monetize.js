(() => {
    const gameId = {{{ JSON.stringify(GAME_MONETIZE_ID || "") }}};
    const minimumIntervalMs = 180000;
    let ready = false;
    let paused = false;
    let nextAdAt = performance.now() + 30000;
    let instance;
    let canvas;

    window.cozyGameMonetize = {
        attach(unityInstance, gameCanvas) {
            instance = unityInstance;
            canvas = gameCanvas;
        },
        showInterstitial() {
            const now = performance.now();
            if (!ready || !instance || paused || now < nextAdAt ||
                typeof window.sdk?.showBanner !== "function") {
                return;
            }

            nextAdAt = now + minimumIntervalMs;
            try {
                window.sdk.showBanner();
            } catch (error) {
                console.warn("GameMonetize could not start an ad.", error);
            }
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
                    break;
                case "SDK_GAME_PAUSE":
                    if (instance && !paused) {
                        paused = true;
                        canvas.inert = true;
                        instance.SendMessage("CozyGameMonetize", "PauseForAd");
                    }
                    break;
                case "SDK_GAME_START":
                    if (paused) {
                        paused = false;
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
    document.head.appendChild(script);
})();

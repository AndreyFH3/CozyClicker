mergeInto(LibraryManager.library, {
    CozyGameMonetize_IsActive: function () {
        return window.cozyGameMonetize ? 1 : 0;
    },
    CozyGameMonetize_ShowAd: function () {
        if (window.cozyGameMonetize) {
            window.cozyGameMonetize.showInterstitial();
        }
    }
});

# Реклама и бонусы

[OpenWindow](../../../Assets/Data/Scripts/Animations/OpenWindow.cs) запрашивает межстраничную рекламу при открытии нового окна. Яндекс идёт через YG2. GameMonetize также запрашивает первый показ по кнопке начала игры через [StartupLoadingController](../../../Assets/Data/Scripts/Core/StartupLoadingController.cs). Оба вызова GameMonetize используют [GameMonetizePlatform](../../../Assets/Data/Scripts/Core/GameMonetizePlatform.cs), [WebGL-мост](../../../Assets/Plugins/CozyGameMonetize.jslib) и [шаблон](../../../Assets/WebGLTemplates/GameMonetize/game-monetize.js).

Rewarded-показы Яндекса обслуживает [YGRewardedAdsService](../../../Assets/Data/Scripts/Core/Ads/YGRewardedAdsService.cs). [AdBonusOfferService](../../../Assets/Data/Scripts/AdBonusOffers/AdBonusOfferService.cs) выдаёт предложения из [AdBonusOfferConfig.asset](../../../Assets/Data/Scriptables/AdBonusOfferConfig.asset). Усиления также могут выдаваться из других наград через [BuffService](../../../Assets/Data/Scripts/AdBonusOffers/AdBonusEffectService.cs). GameMonetize отключает предложения за просмотр, сохраняя общую механику усилений. Яндекс SDK пропускает старт и обработку сборки GameMonetize в [YG2.Initialize](../../../Assets/PluginYourGames/Scripts/Basic/YG2.cs) и [ProcessBuild](../../../Assets/PluginYourGames/Scripts/EditorScr/Editor/BuildModify/ProcessBuild.cs).

## Ручная проверка

Для GameMonetize проверить паузу, звук, возобновление и интервал в Verify Game. Для Яндекса проверить межстраничный показ, успешный rewarded, закрытие и отсутствие выдачи при отказе.

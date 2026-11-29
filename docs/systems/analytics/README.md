# Аналитика

[GameAnalyticsController](../../../Assets/Data/Scripts/Analytics/GameAnalyticsController.cs) подписывается на события игры и отправляет их в Яндекс Метрику через YG2. [AnalyticsRuntimeSave](../../../Assets/Data/Scripts/Analytics/AnalyticsRuntimeSave.cs) хранит состояние отслеживания.

GameMonetize пропускает подписки контроллера и отправку в Метрику.

## Ручная проверка

В Яндексе проверить событие старта и события затронутой системы. В GameMonetize проверить отсутствие запросов Метрики.

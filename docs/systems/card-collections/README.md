# Коллекции карт

[CardCollectionService](../../../Assets/Data/Scripts/CardCollections/CardCollectionService.cs) ведёт карты и награды наборов. [CardCollectionsPresenter](../../../Assets/Data/Scripts/CardCollectionMVP/CardCollectionsPresenter.cs) обновляет экран и управляет предложением сундука.

[CardCollectionConfig.asset](../../../Assets/Data/Scriptables/CardCollectionConfig.asset) задаёт наборы. [CardCollectionBonusService](../../../Assets/Data/Scripts/CardCollections/CardCollectionBonusService.cs) применяет бонусы. GameMonetize скрывает сундук за просмотр рекламы.

## Ручная проверка

Получить карту из обычного сундука, проверить отображение и сохранение. Собрать набор и убедиться, что награда выдаётся один раз.

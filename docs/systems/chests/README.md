# Сундуки

[ChestRewardService](../../../Assets/Data/Scripts/Chests/ChestRewardService.cs) выбирает и выдаёт награду. [ChestOpenPresenter](../../../Assets/Data/Scripts/ChestsMVP/ChestOpenPresenter.cs) связывает результат с анимацией открытия.

[ChestConfig.asset](../../../Assets/Data/Scriptables/ChestConfig.asset) задаёт наборы наград. Сундуки могут выдаваться из магазина, заданий и других наград. Карты передаются системе коллекций.

## Ручная проверка

Открыть сундук из доступного источника, сверить показанные предметы и фактическую выдачу, затем проверить результат после перезапуска.

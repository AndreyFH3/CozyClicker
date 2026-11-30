# Прогрессия

[PlayerProgressionService](../../../Assets/Data/Scripts/PlayerProgression/PlayerProgressionService.cs) начисляет опыт, рассчитывает порог и завершает уровни. [PlayerProgressionRuntimeSave](../../../Assets/Data/Scripts/PlayerProgression/PlayerProgressionRuntimeSave.cs) хранит число завершённых уровней и текущий опыт.

[GameConfig.asset](../../../Assets/Data/Scriptables/GameConfig.asset) задаёт источники опыта, награды, бонусы и параметры прогрессии. См. [расчёт GameMonetize](game-monetize-balance.md) и [прежние заметки по балансу](balance-notes.md).

## Ручная проверка

Набрать порог, завершить уровень, проверить сброс временного прогресса, постоянные награды, открытие функций и сохранение результата.

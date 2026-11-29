# Ежедневный вход

[DailyLoginService](../../../Assets/Data/Scripts/DailyLogin/Services/DailyLoginService.cs) вычисляет доступность награды и применяет её через [RewardService](../../../Assets/Data/Scripts/DailyLogin/Services/RewardService.cs). UI находится в [DailyLoginMVP](../../../Assets/Data/Scripts/DailyLoginMVP).

[DailyLoginConfig.asset](../../../Assets/Data/Scriptables/DailyLoginConfig.asset) задаёт серию и награды. Сохранение хранится в [DailyLoginRuntimeSave](../../../Assets/Data/Scripts/DailyLogin/Save/DailyLoginRuntimeSave.cs).

## Ручная проверка

Проверить открытие награды, выдачу один раз и сохранение серии после перехода дня.

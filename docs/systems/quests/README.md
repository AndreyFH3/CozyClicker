# Задания

[QuestService](../../../Assets/Data/Scripts/QuestSystem/QuestService.cs) ведёт общие задания. [DailyQuestService](../../../Assets/Data/Scripts/DailyQuests/DailyQuestService.cs) строит ежедневную доску, подписывается на события и начисляет очки после выполнения. UI находится в [DailyQuestMVP](../../../Assets/Data/Scripts/DailyQuestMVP).

[QuestConfig.asset](../../../Assets/Data/Scriptables/QuestConfig.asset) и [DailyQuestConfig.asset](../../../Assets/Data/Scriptables/DailyQuestConfig.asset) описывают цели и награды. GameMonetize скрывает ежедневную цель просмотра рекламы. Остальные заданные цели дают суммарно 13 очков, последний порог равен 13.

## Ручная проверка

Проверить начисление прогресса, получение очков, выдачу награды за порог и правила сброса. В GameMonetize пройти до последнего порога без рекламы.

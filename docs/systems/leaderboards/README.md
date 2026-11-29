# Рейтинг

[LeaderboardService](../../../Assets/Data/Scripts/Leaderboards/LeaderboardService.cs) отправляет уровень игрока в YG2, запрашивает таблицу и инициирует авторизацию. [LeaderboardPresenter](../../../Assets/Data/Scripts/LeaderboardMVP/LeaderboardPresenter.cs) передаёт результаты экрану.

[LeaderboardConfig.asset](../../../Assets/Data/Scriptables/LeaderboardConfig.asset) задаёт имя и объём выдачи. Для GameMonetize [LeaderboardOpenButton](../../../Assets/Data/Scripts/LeaderboardMVP/LeaderboardOpenButton.cs) скрывает точку входа.

## Ручная проверка

В Яндексе проверить гостя, вход, отправку нового результата и выдачу строк. В GameMonetize проверить отсутствие кнопки и запросов рейтинга.

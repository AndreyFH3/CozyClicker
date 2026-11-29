# Офлайн-доход

[OfflineIncomeActivityTracker](../../../Assets/Data/Scripts/OfflineIncomeMVP/OfflineIncomeActivityTracker.cs) обновляет отметку активности. [OfflineIncomeModel](../../../Assets/Data/Scripts/OfflineIncomeMVP/OfflineIncomeModel.cs) после загрузки рассчитывает награду, а [OfflineIncomePresenter](../../../Assets/Data/Scripts/OfflineIncomeMVP/OfflineIncomePresenter.cs) связывает её с окном.

[GameConfig.asset](../../../Assets/Data/Scriptables/GameConfig.asset) содержит порог показа, максимальное время, процент базового дохода и множители. Play Mode и браузер GameMonetize скрывают вариант за рекламу.

## Ручная проверка

Выйти после получения пассивного дохода и повторно открыть игру позже порога. Проверить сумму, доступные способы получения и однократную выдачу.

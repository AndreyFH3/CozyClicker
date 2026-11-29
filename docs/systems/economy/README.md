# Клики и экономика

[ClickableObject](../../../Assets/Data/Scripts/ClickableObject.cs) передаёт клик в [GameStartRouter](../../../Assets/Data/Scripts/Core/GameStartRouter.cs). Роутер берёт доход клика из улучшений, применяет усиления, начисляет монеты в [Wallet](../../../Assets/Data/Scripts/Core/Wallet/Wallet.cs) и сообщает о клике сервису прогрессии.

Базовые значения лежат в [GameConfig.asset](../../../Assets/Data/Scriptables/GameConfig.asset). Кошелёк хранит soft, decor и hard. Его события используют UI, задания и сохранение.

## Ручная проверка

Клик начисляет монеты и опыт. Расход меняет нужную валюту. Покупка при нехватке средств оставляет остаток прежним.

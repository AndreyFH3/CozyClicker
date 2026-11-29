# Магазин и покупки

[ShopModel](../../../Assets/Data/Scripts/ShopMVP/ShopModel.cs) собирает улучшения и предложения из [GameConfig.asset](../../../Assets/Data/Scriptables/GameConfig.asset). [ShopPresenter](../../../Assets/Data/Scripts/ShopMVP/ShopPresenter.cs) передаёт данные в [ShopView](../../../Assets/Data/Scripts/ShopMVP/ShopView.cs). [ShopRuntimeSave](../../../Assets/Data/Scripts/ShopMVP/ShopRuntimeSave.cs) хранит уровни и пересчитывает доход.

Обычные улучшения оплачиваются мягкой валютой. Предложения могут использовать игровую валюту, rewarded или реальные деньги. [PurchaseSystem](../../../Assets/Data/Scripts/PurchaseSystem/PurchaseSystem.cs) проводит реальную покупку через YG2, запрашивает сохранение после выдачи и затем помечает покупку использованной. GameMonetize оставляет предложения за игровую валюту.

## Ручная проверка

Купить улучшение и проверить цену, доход и восстановление уровня после перезапуска. Проверить видимость предложений на обеих площадках. В Яндексе проверить подтверждение, отмену и восстановление покупки.

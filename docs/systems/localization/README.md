# Локализация

[LocalizationService](../../../Assets/Data/Scripts/Localization/LocalizationService.cs) выдаёт переводы из [LocalizationConfig.asset](../../../Assets/Data/Scriptables/LocalizationConfig.asset) и сохраняет выбор языка в PlayerPrefs. В Unity конфиг открывается через **Tools → Localization → Open Config**.

Если выбор уже сохранён, используется он. Для GameMonetize при первом старте используется русский для русской системной локали и английский для остальных. Для Яндекса начальное значение берётся из YG2.

## Ручная проверка

На чистом профиле проверить начальный язык. Переключить язык, проверить динамические подписи и перезагрузить игру.

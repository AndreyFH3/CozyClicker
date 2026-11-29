# Звук и настройки

[AudioService](../../../Assets/Data/Scripts/Audio/AudioService.cs) управляет звуком и [AudioConfig.asset](../../../Assets/Data/Scriptables/AudioConfig.asset). [SettingsWindow](../../../Assets/Data/Scripts/Settings/SettingsWindow.cs) хранит выбор настроек, [MusicPlaylistPlayer](../../../Assets/Data/Scripts/Audio/MusicPlaylistPlayer.cs) воспроизводит музыку.

Во время межстраничной рекламы GameMonetize приостанавливает AudioListener и затем возвращает предыдущее состояние.

## Ручная проверка

Проверить музыку, эффекты, изменение громкости и сохранение настроек. Проверить, что реклама глушит игру и сохраняет пользовательские настройки после закрытия.

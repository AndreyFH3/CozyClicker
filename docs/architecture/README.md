# Архитектура

[SampleScene](../../Assets/Data/Scenes/SampleScene.unity) включена в список сцен сборки. В ней `SceneContext` запускает [GameInstaller](../../Assets/Data/Scripts/Installers/GameInstaller.cs) для игровых сервисов и ссылок сцены. [ScriptableInstaller](../../Assets/Data/Scripts/Installers/ScriptableInstaller.cs) подключает конфиги из [ScriptableInstaller.asset](../../Assets/Data/Scriptables/ScriptableInstaller.asset).

В экранах магазина, сундуков и рейтинга View обрабатывает взаимодействие с интерфейсом, Presenter связывает экран с Model или Service. Для части необязательных ссылок инсталлер назначает Null View или создаёт представление в рантайме. Кошелёк и основной экран магазина зависят от ссылок сцены.

Игровой код живёт в `Assets/Data/Scripts`, конфигурации в `Assets/Data/Scriptables`, код PluginYG2 в `Assets/PluginYourGames`, шаблоны сборки в `Assets/WebGLTemplates`. Для изменения поведения проверь и код, и значения в Unity-ассетах. Для платформенных изменений проверяй [GameMonetize](../platforms/gamemonetize/README.md) и [Яндекс Игры](../platforms/yandex-games/README.md).

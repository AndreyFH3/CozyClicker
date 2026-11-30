# GameMonetize

В репозитории есть [шаблон GameMonetize](../../../Assets/WebGLTemplates/GameMonetize/index.html). Он подключает публичный HTML5 SDK через [game-monetize.js](../../../Assets/WebGLTemplates/GameMonetize/game-monetize.js). Для интеграции нужен Game ID из черновика игры. Для проверки реального показа потребуется загрузить WebGL-сборку в этот черновик. [Документация SDK](https://gamemonetize.com/sdk)

## Настройка сборки

1. В Unity откройте **File → Build Profiles**, выберите базовую платформу **Web** и проверьте наличие `Assets/Data/Scenes/SampleScene.unity` в списке сцен. Если активен **Web - Mobile - Development**, переключитесь на базовую платформу. У этого профиля собственные Player Settings с шаблоном `YandexGames` и выключенным Decompression Fallback.
2. Откройте **Edit → Project Settings → Player → Web → Resolution and Presentation → Web Template**. Установите **GameMonetize**. В появившееся поле **Game Monetize ID** вставьте Game ID. Перевыберите шаблон, если поле ещё не появилось.
3. В **Publishing Settings** проверьте **Decompression Fallback**. Соберите игру в отдельную пустую папку и упакуйте её содержимое в ZIP с `index.html` в корне.
4. Перед загрузкой проверьте ZIP. В корне должны быть `index.html` и `game-monetize.js`. В `index.html` должна быть ссылка на `game-monetize.js`. В сжатой сборке с включённым Decompression Fallback файлы данных, фреймворка и WASM должны иметь расширение `.unityweb`. Папки с суффиксом `_DoNotShip` в ZIP можно исключить.
5. Загрузите проверенный ZIP в черновик и откройте **Verify Game**. Сценарии проверки описаны в [чек-листе](manual-checklist.md).

Если в консоли появляется `YaGames is not defined`, проверьте, какой шаблон попал в `index.html`. Если загрузчик сообщает об отсутствии `Content-Encoding: br` для файлов `.br`, пересоберите с включённым Decompression Fallback в настройках активного профиля. [Рекомендации GameMonetize для Unity](https://gamemonetize.com/blog/beginner-s-guide-to-unity-webgl-how-to-open-test-add-the-gamemonetize-sdk-and-upload-your-game)

В широком плеере (например, 800 × 600) игровая область 9:16 центрируется на градиентном фоне. В портретном окне 9:16 или уже игра занимает всю область, включая высокие экраны телефонов. Шаблон выбирает режим по пропорциям самого окна или iframe.

## Что работает в каждом режиме

| Режим | Поведение |
| --- | --- |
| Unity Play Mode с шаблоном GameMonetize | Доступны игровой цикл, интерфейс и локальный прогресс редактора. Вызов рекламы в редакторе пустой, симулятора GameMonetize нет. |
| Локальная WebGL-сборка с пустым Game ID | Игра и локальный прогресс в браузере работают без загрузки рекламного SDK. |
| WebGL-сборка в Verify Game | SDK подключается с Game ID. Первый запрос рекламы инициируется кнопкой «Начать игру». Если SDK ещё загружается, запрос ждёт его готовности. Следующие запросы происходят при открытии игровых окон с интервалом не менее трёх минут. Фактический показ зависит от SDK и доступности рекламы. |

Если в Verify Game видны `SDK_READY` и `Requested the preroll advertisement`, запрос дошёл до SDK. При `AD_CANCELED` проверьте во вкладке Network запрос с рекламным тегом и ресурсы IMA. Если они завершаются `ERR_CONNECTION_RESET`, повторите проверку в чистом профиле браузера и на другой сети. Сообщение SDK `requested too soon` само по себе не показывает, сколько раз игра вызывала API. Это можно проверить по счётчику `requests`.

Для диагностики в консоли игрового iframe вызовите `window.cozyGameMonetize.getAdStatus()`. Поля `configured`, `sdkLoaded` и `apiAvailable` показывают наличие ID, загрузку скрипта и доступность API. `requests` считает вызовы `showBanner()`, `requestFailed` показывает синхронную ошибку вызова, `starts` и `finishes` считают события паузы и возобновления. Если запрос ушёл, а показа нет, проверьте вкладку Network на блокировку `ima3.js`. Через три минуты закройте и снова откройте магазин для повторного запроса. [Руководство GameMonetize по тестированию](https://gamemonetize.com/blog/beginner-s-guide-to-unity-webgl-how-to-open-test-add-the-gamemonetize-sdk-and-upload-your-game)

В GameMonetize хранилище локальное для браузера и сайта. Облачный прогресс Яндекса туда автоматически не переносится. Из интерфейса убраны рейтинг, реальные покупки и действия за rewarded-рекламу. Внутриигровые покупки за валюту и обычный офлайн-доход доступны. В двух точках PluginYG2 пропускается инициализация и обработка сборки для шаблона GameMonetize. После обновления SDK сверьте эти изменения по [описанию рекламы](../../systems/ads/README.md).

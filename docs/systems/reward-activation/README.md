# Активация наград

[RewardActivationService](../../../Assets/Data/Scripts/RewardActivation/RewardActivationService.cs) обрабатывает награды, для которых требуется отдельное подтверждение. [RewardActivationView](../../../Assets/Data/Scripts/RewardActivation/RewardActivationView.cs) показывает предложение игроку. Связи со сценой и сервисом задаёт [GameInstaller](../../../Assets/Data/Scripts/Installers/GameInstaller.cs).

Награды и подписи окна задаются в конфигурации источника награды. При изменении источника проверь передачу параметров до окна, возврат в исходный экран и выдачу через соответствующий сервис.

## Ручная проверка

Получить награду с подтверждением. Проверить правильную подпись, закрытие окна, продолжение исходного сценария и однократную выдачу.

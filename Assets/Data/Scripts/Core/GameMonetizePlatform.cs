using System.Runtime.InteropServices;
using UnityEngine;
using UnityTime = UnityEngine.Time;

namespace Core
{
    public sealed class GameMonetizePlatform : MonoBehaviour
    {
#if UNITY_WEBGL && !UNITY_EDITOR
        [DllImport("__Internal")]
        private static extern int CozyGameMonetize_IsActive();

        [DllImport("__Internal")]
        private static extern void CozyGameMonetize_ShowAd();

        public static bool IsActive { get; } = CozyGameMonetize_IsActive() != 0;
#elif UNITY_EDITOR
        public static bool IsActive => UnityEditor.PlayerSettings.WebGL.template == "PROJECT:GameMonetize";
#else
        public static bool IsActive => false;
#endif

        private float _previousTimeScale;
        private bool _previousAudioPause;
        private bool _adPaused;

        [RuntimeInitializeOnLoadMethod(RuntimeInitializeLoadType.BeforeSceneLoad)]
        private static void Initialize()
        {
#if UNITY_WEBGL && !UNITY_EDITOR
            if (!IsActive)
                return;

            var bridge = new GameObject("CozyGameMonetize");
            DontDestroyOnLoad(bridge);
            bridge.AddComponent<GameMonetizePlatform>();
#endif
        }

        public static void ShowInterstitial()
        {
#if UNITY_WEBGL && !UNITY_EDITOR
            CozyGameMonetize_ShowAd();
#endif
        }

        [UnityEngine.Scripting.Preserve]
        public void PauseForAd()
        {
            if (_adPaused)
                return;

            _previousTimeScale = UnityTime.timeScale;
            _previousAudioPause = AudioListener.pause;
            _adPaused = true;
            UnityTime.timeScale = 0;
            AudioListener.pause = true;
        }

        [UnityEngine.Scripting.Preserve]
        public void ResumeAfterAd()
        {
            if (!_adPaused)
                return;

            UnityTime.timeScale = _previousTimeScale;
            AudioListener.pause = _previousAudioPause;
            _adPaused = false;
        }
    }
}

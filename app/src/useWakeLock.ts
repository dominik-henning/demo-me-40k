import { useEffect } from 'react';
import { Capacitor } from '@capacitor/core';
import { KeepAwake } from '@capacitor-community/keep-awake';

interface WakeLockSentinelLike { release: () => Promise<void> }
interface WakeLockNavigator { wakeLock?: { request: (type: 'screen') => Promise<WakeLockSentinelLike> } }

/** Hält den Bildschirm an, solange `active` wahr ist. Nativ per Plugin, im Browser per Screen Wake Lock API. */
export function useWakeLock(active: boolean) {
  useEffect(() => {
    if (!active) return;
    if (Capacitor.isNativePlatform()) {
      KeepAwake.keepAwake().catch(() => undefined);
      return () => { KeepAwake.allowSleep().catch(() => undefined); };
    }
    const nav = navigator as Navigator & WakeLockNavigator;
    if (!nav.wakeLock) return;
    let lock: WakeLockSentinelLike | null = null;
    let cancelled = false;
    const request = () => {
      nav.wakeLock?.request('screen').then((l) => {
        if (cancelled) l.release().catch(() => undefined);
        else lock = l;
      }).catch(() => undefined);
    };
    const onVisible = () => { if (document.visibilityState === 'visible') request(); };
    request();
    document.addEventListener('visibilitychange', onVisible);
    return () => {
      cancelled = true;
      document.removeEventListener('visibilitychange', onVisible);
      lock?.release().catch(() => undefined);
    };
  }, [active]);
}

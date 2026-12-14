import { useEffect } from 'react';
import { AppState, type AppStateStatus } from 'react-native';
import { listeningSessionManager } from './ListeningSessionManager';

/** background 60초 유예 — 청취 기록 세션 보호 */
export function useAppStateSessionGuard(): void {
  useEffect(() => {
    let currentState = AppState.currentState;

    const onChange = (nextState: AppStateStatus) => {
      if (currentState.match(/active/) && nextState === 'background') {
        listeningSessionManager.onAppBackground();
      }

      if (currentState === 'background' && nextState.match(/active/)) {
        listeningSessionManager.onAppForeground();
      }

      currentState = nextState;
    };

    const subscription = AppState.addEventListener('change', onChange);
    return () => subscription.remove();
  }, []);
}

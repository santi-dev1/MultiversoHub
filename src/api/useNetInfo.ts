import NetInfo, { NetInfoState } from '@react-native-community/netinfo';
import { useEffect, useState } from 'react';
import { trackEvent } from '../lib/telemetry';


export const useNetInfo = () => {
  const [isConnected, setIsConnected] = useState<boolean | null>(null);

  useEffect(() => {

    const unsubscribe = NetInfo.addEventListener((state: NetInfoState) => {
      
      const hasConnection = state.isConnected === true && state.isInternetReachable !== false;
      
      
      if (isConnected !== hasConnection) {
        trackEvent('OFFLINE_MODE', hasConnection ? 'Conectado de nuevo' : 'Se perdió la conexión');
      }

      setIsConnected(hasConnection);
    });

    
    return () => unsubscribe();
  }, [isConnected]);

  return isConnected;
};
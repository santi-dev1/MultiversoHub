export type TelemetryActionType = 
  | 'NAVIGATION'
  | 'FAVORITE_ADDED'
  | 'FAVORITE_REMOVED'
  | 'API_FETCH'
  | 'ERROR'
  | 'OFFLINE_MODE'
  | 'DATA_CLEARED';


export const trackEvent = (action: TelemetryActionType, details: string | object): void => {
  
  const detailString = typeof details === 'string' ? details : JSON.stringify(details);
  
  console.log(`[TELEMETRY] - [${new Date().toISOString()}] - [${action}]: ${detailString}`);
};
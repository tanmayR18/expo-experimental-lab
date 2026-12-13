/**
 * The app is locked to light mode: always report 'light' regardless of the device setting.
 */
export function useColorScheme(): 'light' {
  return 'light';
}

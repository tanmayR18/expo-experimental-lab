/**
 * The app is locked to light mode: always report 'light' regardless of the browser setting.
 */
export function useColorScheme(): 'light' {
  return 'light';
}

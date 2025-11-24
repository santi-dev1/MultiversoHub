import { useThemeContext } from "@/src/context/ThemeContext";

export function useColorScheme() {
  const { theme } = useThemeContext();
  return theme; 
}
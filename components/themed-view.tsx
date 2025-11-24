import { useThemeColor } from "@/hooks/use-theme-color";
import { View, type ViewProps } from "react-native";

export type ThemedViewProps = ViewProps & {
  lightColor?: string;
  darkColor?: string;
  variant?: "default" | "card" | "glass";
};

export function ThemedView({
  style,
  lightColor,
  darkColor,
  variant = "default",
  ...otherProps
}: ThemedViewProps) {
  const backgroundColor = useThemeColor(
    { light: lightColor, dark: darkColor },
    "background"
  );

  const cardColor = useThemeColor(
    { light: "#f1f1f1", dark: "#1e1e1e" },
    "background"
  );

  const glassColor = "rgba(255,255,255,0.08)";

  const variants = {
    default: {
      backgroundColor,
    },
    card: {
      backgroundColor: cardColor,
      padding: 16,
      borderRadius: 16,
    },
    glass: {
      backgroundColor: glassColor,
      padding: 16,
      borderRadius: 20,
      overflow: "hidden",
    },
  };

  return <View style={[variants[variant], style]} {...otherProps} />;
}

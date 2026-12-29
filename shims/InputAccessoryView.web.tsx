import { View, type ViewProps } from "react-native";

export default function InputAccessoryView({ children, ...props }: ViewProps) {
  if (!children) return null;
  return <View {...props}>{children}</View>;
}

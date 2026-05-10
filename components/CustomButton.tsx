import {
  TouchableOpacity,
  Text,
} from "react-native";

import COLORS from "../constants/colors";

type Props = {
  title: string;
  onPress: () => void;
};

export default function CustomButton({
  title,
  onPress,
}: Props) {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={{
        backgroundColor: COLORS.primary,
        padding: 16,
        borderRadius: 10,
        alignItems: "center",
      }}
    >
      <Text
        style={{
          color: COLORS.white,
          fontSize: 18,
          fontWeight: "bold",
        }}
      >
        {title}
      </Text>
    </TouchableOpacity>
  );
}
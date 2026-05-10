import {
  TouchableOpacity,
  Text,
} from "react-native";

import COLORS from "../constants/colors";

type Props = {
  title: string;
  selected: boolean;
  onPress: () => void;
};

export default function GenderButton({
  title,
  selected,
  onPress,
}: Props) {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={{
        backgroundColor: selected
          ? COLORS.primary
          : COLORS.white,

        borderWidth: 1,
        borderColor: COLORS.primary,

        paddingVertical: 14,
        borderRadius: 10,
        alignItems: "center",
        marginBottom: 15,
      }}
    >
      <Text
        style={{
          color: selected
            ? COLORS.white
            : COLORS.primary,

          fontSize: 16,
          fontWeight: "600",
        }}
      >
        {title}
      </Text>
    </TouchableOpacity>
  );
}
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

export default function InterestChip({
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

        paddingVertical: 10,
        paddingHorizontal: 20,
        borderRadius: 30,
        marginRight: 10,
        marginBottom: 10,
      }}
    >
      <Text
        style={{
          color: selected
            ? COLORS.white
            : COLORS.primary,

          fontWeight: "600",
        }}
      >
        {title}
      </Text>
    </TouchableOpacity>
  );
}
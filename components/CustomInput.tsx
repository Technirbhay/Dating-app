import { TextInput } from "react-native";
import COLORS from "../constants/colors";

type Props = {
    multiline?: boolean;
  placeholder: string;
  value: string;
  onChangeText: (text: string) => void;
  keyboardType?: any;
};

export default function CustomInput({
    multiline,
  placeholder,
  value,
  onChangeText,
  keyboardType,
}: Props) {
  return (
    <TextInput
    multiline={multiline}
      placeholder={placeholder}
      value={value}
      onChangeText={onChangeText}
      keyboardType={keyboardType}
      style={{
        height: multiline ? 120 : 55,
        borderWidth: 1,
        borderColor: COLORS.border,
        borderRadius: 10,
        padding: 15,
        fontSize: 16,
        marginBottom: 20,
      }}
    />
  );
}
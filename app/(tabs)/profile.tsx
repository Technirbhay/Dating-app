import {
  SafeAreaView,
  Text,
} from "react-native";

export default function ProfileScreen() {
  return (
    <SafeAreaView
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text
        style={{
          fontSize: 28,
          fontWeight: "bold",
        }}
      >
        My Profile 👤
      </Text>
    </SafeAreaView>
  );
}
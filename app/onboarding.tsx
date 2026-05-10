import {
  SafeAreaView,
  Text,
  View,
} from "react-native";

import { router } from "expo-router";

import COLORS from "../constants/colors";
// import CustomInput from "../components/CustomInput";
import CustomButton from "../components/CustomButton";

export default function OnboardingScreen() {
  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: COLORS.white,
        justifyContent: "center",
        padding: 20,
      }}
    >
      <Text
        style={{
          fontSize: 36,
          fontWeight: "bold",
          marginBottom: 20,
        }}
      >
        Find Your Match ❤️
      </Text>

      <Text
        style={{
          fontSize: 18,
          color: COLORS.gray,
          marginBottom: 40,
        }}
      >
        Meet new people nearby and build meaningful connections.
      </Text>

      <CustomButton
        title="Get Started"
        onPress={() => router.push("/profile-setup")}
      />
    </SafeAreaView>
  );
}
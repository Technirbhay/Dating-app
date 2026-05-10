import { useState } from "react";
import { router } from "expo-router";
import COLORS from "../constants/colors";
import CustomInput from "../components/CustomInput";

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

export default function LoginScreen() {
  const [phone, setPhone] = useState("");

  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: COLORS.white,
        justifyContent: "center",
        padding: 20,
      }}
    >
      {/* Heading */}

      <Text
        style={{
          fontSize: 32,
          fontWeight: "bold",
          marginBottom: 10,
        }}
      >
        Welcome 👋
      </Text>

      <Text
        style={{
          fontSize: 16,
          color: COLORS.gray,
          marginBottom: 40,
        }}
      >
        Login with your phone number
      </Text>

      {/* Input */}

    <CustomInput
  placeholder="Enter Phone Number"
  value={phone}
  onChangeText={setPhone}
  keyboardType="phone-pad"
/>

      {/* Button */}

      <TouchableOpacity
        onPress={() => router.push("/otp")}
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
          Continue
        </Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}
import { useState } from "react";
import CustomInput from "../components/CustomInput";
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
} from "react-native";

import { router } from "expo-router";
import COLORS from "../constants/colors";

export default function OtpScreen() {
  const [otp, setOtp] = useState("");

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
          fontSize: 32,
          fontWeight: "bold",
          marginBottom: 10,
        }}
      >
        Verify OTP 🔐
      </Text>

      <Text
        style={{
          fontSize: 16,
          color: COLORS.gray,
          marginBottom: 40,
        }}
      >
        Enter the 6 digit code
      </Text>

     <CustomInput
  placeholder="Enter OTP"
  value={otp}
  onChangeText={setOtp}
  keyboardType="number-pad"
/>

      <TouchableOpacity
        onPress={() => router.push("/onboarding")}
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
          Verify OTP
        </Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}
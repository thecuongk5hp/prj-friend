import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRegistration } from "@/contexts/RegistrationContext";

export default function EnterNameScreen() {
  const router = useRouter();
  const { updateRegistrationData } = useRegistration();
  const [lastName, setLastName] = useState("");
  const [firstName, setFirstName] = useState("");

  const handleContinue = () => {
    if (lastName.trim() && firstName.trim()) {
      // Lưu tên vào registration context
      updateRegistrationData({
        firstName: firstName.trim(),
        lastName: lastName.trim(),
      });
      // Navigate to enter birthday screen
      router.push("/enter-birthday");
    }
  };

  const handleFindAccount = () => {
    // Navigate to login screen
    router.replace("/(tabs)/home");
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => router.back()}
            style={styles.backButton}
          >
            <Ionicons name="arrow-back" size={24} color="#000000" />
          </TouchableOpacity>
        </View>

        {/* Title */}
        <Text style={styles.title}>Bạn tên gì?</Text>

        {/* Instructions */}
        <Text style={styles.instructions}>
          Nhập tên bạn sử dụng trong đời thực.
        </Text>

        {/* Name Input Fields */}
        <View style={styles.inputContainer}>
          <TextInput
            style={[styles.input, styles.inputLeft]}
            placeholder="Họ"
            placeholderTextColor="#999999"
            value={lastName}
            onChangeText={setLastName}
            autoCapitalize="words"
          />
          <TextInput
            style={styles.input}
            placeholder="Tên"
            placeholderTextColor="#999999"
            value={firstName}
            onChangeText={setFirstName}
            autoCapitalize="words"
          />
        </View>

        {/* Continue Button */}
        <TouchableOpacity
          style={[
            styles.continueButton,
            (!lastName.trim() || !firstName.trim()) && styles.continueButtonDisabled,
          ]}
          onPress={handleContinue}
          disabled={!lastName.trim() || !firstName.trim()}
          activeOpacity={0.8}
        >
          <Text style={styles.continueButtonText}>Tiếp</Text>
        </TouchableOpacity>

        {/* Find Account Link */}
        <TouchableOpacity
          style={styles.findAccountLink}
          onPress={handleFindAccount}
          activeOpacity={0.7}
        >
          <Text style={styles.findAccountLinkText}>Tìm tài khoản của tôi</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  header: {
    paddingTop: 16,
    paddingBottom: 8,
  },
  backButton: {
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontSize: 32,
    fontWeight: "700",
    color: "#000000",
    marginTop: 8,
    marginBottom: 16,
  },
  instructions: {
    fontSize: 16,
    color: "#000000",
    marginBottom: 32,
    lineHeight: 24,
  },
  inputContainer: {
    flexDirection: "row",
    marginBottom: 32,
  },
  input: {
    flex: 1,
    height: 56,
    borderWidth: 1,
    borderColor: "#DDDFE2",
    borderRadius: 8,
    paddingHorizontal: 16,
    fontSize: 16,
    color: "#000000",
    backgroundColor: "#FFFFFF",
  },
  inputLeft: {
    marginRight: 12,
  },
  continueButton: {
    backgroundColor: "#00A5FF",
    borderRadius: 8,
    paddingVertical: 16,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 24,
  },
  continueButtonDisabled: {
    backgroundColor: "#CCCCCC",
    opacity: 0.6,
  },
  continueButtonText: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "600",
  },
  findAccountLink: {
    alignItems: "center",
    justifyContent: "center",
  },
  findAccountLinkText: {
    color: "#00A5FF",
    fontSize: 16,
    fontWeight: "500",
  },
});

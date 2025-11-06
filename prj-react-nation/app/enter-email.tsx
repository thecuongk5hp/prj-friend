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

export default function EnterEmailScreen() {
  const router = useRouter();
  const { registrationData, updateRegistrationData } = useRegistration();
  const [email, setEmail] = useState(registrationData.email || "");

  const handleContinue = () => {
    if (email.trim() && isValidEmail(email.trim())) {
      // Lưu email vào registration context
      updateRegistrationData({ email: email.trim() });
      // Navigate to enter password screen
      router.push("/enter-password");
    }
  };

  const handleFindAccount = () => {
    // Navigate to login screen
    router.replace("/(tabs)/home");
  };

  const isValidEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  return (
    <View style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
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
          <Text style={styles.title}>Email của bạn là gì?</Text>

          {/* Instructions */}
          <Text style={styles.instructions}>
            Nhập email có thể dùng để liên hệ với bạn. Sẽ không ai nhìn thấy thông tin này trên trang cá nhân của bạn.
          </Text>

          {/* Email Input Field */}
          <TextInput
            style={styles.input}
            placeholder="Email"
            placeholderTextColor="#8A8D91"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
          />

          {/* Additional Information */}
          <View style={styles.infoContainer}>
            <Text style={styles.infoText}>
              Bạn cũng sẽ nhận được email của chúng tôi và có thể chọn không nhận bất cứ lúc nào.{" "}
                    <Text style={styles.learnMoreLink}>
                      Tìm hiểu thêm
                    </Text>
            </Text>
          </View>

          {/* Continue Button */}
          <TouchableOpacity
            style={[
              styles.continueButton,
              (!email.trim() || !isValidEmail(email.trim())) && styles.continueButtonDisabled,
            ]}
            onPress={handleContinue}
            disabled={!email.trim() || !isValidEmail(email.trim())}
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
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F9FA",
  },
  safeArea: {
    flex: 1,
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
    marginBottom: 24,
    lineHeight: 24,
  },
  input: {
    height: 56,
    backgroundColor: "#F2F3F5",
    borderWidth: 1,
    borderColor: "#DDDFE2",
    borderRadius: 8,
    paddingHorizontal: 16,
    fontSize: 16,
    color: "#000000",
    marginBottom: 16,
  },
  infoContainer: {
    marginBottom: 32,
  },
  infoText: {
    fontSize: 14,
    color: "#65676B",
    lineHeight: 20,
  },
  learnMoreLink: {
    color: "#00A5FF",
    textDecorationLine: "underline",
  },
  continueButton: {
    backgroundColor: "#00A5FF",
    borderRadius: 8,
    paddingVertical: 16,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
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
    textDecorationLine: "underline",
  },
});

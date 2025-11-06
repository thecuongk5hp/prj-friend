import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRegistration } from "@/contexts/RegistrationContext";

type GenderOption = "female" | "male" | "other";

export default function EnterGenderScreen() {
  const router = useRouter();
  const { registrationData, updateRegistrationData } = useRegistration();
  const [selectedGender, setSelectedGender] = useState<GenderOption | null>(
    registrationData.gender
  );

  const handleContinue = () => {
    if (selectedGender) {
      // Lưu giới tính vào registration context
      updateRegistrationData({ gender: selectedGender });
      // Navigate to enter email screen
      router.push("/enter-email");
    }
  };

  const handleFindAccount = () => {
    // Navigate to login screen
    router.replace("/(tabs)/home");
  };

  const handleGenderSelect = (gender: GenderOption) => {
    setSelectedGender(gender);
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
        <Text style={styles.title}>Giới tính của bạn là gì?</Text>

        {/* Instructions */}
        <Text style={styles.instructions}>
          Bạn có thể thay đổi người nhìn thấy giới tính của mình trên trang cá nhân vào lúc khác.
        </Text>

        {/* Gender Selection Options */}
        <View style={styles.optionsContainer}>
          <TouchableOpacity
            style={styles.optionItem}
            onPress={() => handleGenderSelect("female")}
            activeOpacity={0.7}
          >
            <Text style={styles.optionText}>Nữ</Text>
            <View style={styles.radioButton}>
              {selectedGender === "female" && <View style={styles.radioButtonSelected} />}
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.optionItem}
            onPress={() => handleGenderSelect("male")}
            activeOpacity={0.7}
          >
            <Text style={styles.optionText}>Nam</Text>
            <View style={styles.radioButton}>
              {selectedGender === "male" && <View style={styles.radioButtonSelected} />}
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.optionItem}
            onPress={() => handleGenderSelect("other")}
            activeOpacity={0.7}
          >
            <View style={styles.optionContent}>
              <Text style={styles.optionText}>Lựa chọn khác</Text>
              <Text style={styles.optionDescription}>
                Chọn Lựa chọn khác nếu bạn thuộc giới tính khác hoặc không muốn tiết lộ.
              </Text>
            </View>
            <View style={styles.radioButton}>
              {selectedGender === "other" && <View style={styles.radioButtonSelected} />}
            </View>
          </TouchableOpacity>
        </View>

        {/* Continue Button */}
        <TouchableOpacity
          style={[
            styles.continueButton,
            !selectedGender && styles.continueButtonDisabled,
          ]}
          onPress={handleContinue}
          disabled={!selectedGender}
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
  optionsContainer: {
    backgroundColor: "#FFFFFF",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#DDDFE2",
    marginBottom: 32,
    overflow: "hidden",
  },
  optionItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 16,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#E4E6EB",
  },
  optionContent: {
    flex: 1,
    marginRight: 12,
  },
  optionText: {
    fontSize: 17,
    color: "#000000",
    fontWeight: "500",
  },
  optionDescription: {
    fontSize: 14,
    color: "#65676B",
    marginTop: 4,
    lineHeight: 20,
  },
  radioButton: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: "#8A8D91",
    alignItems: "center",
    justifyContent: "center",
  },
  radioButtonSelected: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: "#00A5FF",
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

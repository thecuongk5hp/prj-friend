import { useRouter } from "expo-router";
import React, { useState, useEffect } from "react";
import {
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  Alert,
  ActivityIndicator,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRegistration } from "@/contexts/RegistrationContext";
import { authService } from "@/services/auth";

export default function EnterPasswordScreen() {
  const router = useRouter();
  const { registrationData, updateRegistrationData, clearRegistrationData } = useRegistration();
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);


  const handleContinue = async () => {
    // Chỉ kiểm tra mật khẩu hợp lệ
    if (!password.trim()) {
      Alert.alert("Lỗi", "Vui lòng nhập mật khẩu");
      return;
    }

    if (password.length < 6) {
      Alert.alert("Lỗi", "Mật khẩu phải có ít nhất 6 ký tự");
      return;
    }

    // Kiểm tra mật khẩu có chứa ít nhất chữ cái hoặc số
    const hasLetter = /[a-zA-Z]/.test(password);
    const hasNumber = /[0-9]/.test(password);
    
    if (!hasLetter && !hasNumber) {
      Alert.alert("Lỗi", "Mật khẩu phải chứa ít nhất chữ cái hoặc số");
      return;
    }

    // Kiểm tra dữ liệu đăng ký có đầy đủ không
    if (!registrationData.firstName || !registrationData.lastName) {
      Alert.alert("Lỗi", "Vui lòng nhập đầy đủ thông tin. Vui lòng quay lại và nhập lại từ đầu.");
      return;
    }

    if (!registrationData.email) {
      Alert.alert("Lỗi", "Vui lòng nhập email. Vui lòng quay lại và nhập lại email.");
      return;
    }

    // Lưu mật khẩu vào registration context
    updateRegistrationData({ password: password.trim() });

    // Chuẩn bị dữ liệu đăng ký
    const fullname = `${registrationData.lastName} ${registrationData.firstName}`.trim();
    
    // Tạo số điện thoại từ email (vì backend yêu cầu phone)
    const phone = registrationData.email || `user_${Date.now()}@local.com`;

    setIsLoading(true);
    try {
      const result = await authService.register({
        phone: phone,
        password: password.trim(),
        fullname: fullname,
        email: registrationData.email || undefined,
      });

      if (result.error) {
        Alert.alert("Lỗi đăng ký", result.error);
        setIsLoading(false);
        return;
      }

      if (result.user) {
        // Đăng ký thành công -> xóa dữ liệu đăng ký
        clearRegistrationData();
        setIsLoading(false);
        
        // Hiển thị thông báo và tự động chuyển về trang đăng nhập
        Alert.alert(
          "Đăng ký thành công",
          "Tài khoản của bạn đã được tạo thành công! Vui lòng đăng nhập.",
          [
            {
              text: "OK",
              onPress: () => {
                router.replace("/(tabs)/home");
              },
            },
          ]
        );
      } else {
        Alert.alert("Lỗi đăng ký", "Đăng ký thất bại. Vui lòng thử lại.");
        setIsLoading(false);
      }
    } catch (error) {
      Alert.alert("Lỗi đăng ký", "Đăng ký thất bại. Vui lòng thử lại.");
      setIsLoading(false);
    }
  };

  const handleFindAccount = () => {
    // Navigate to login screen
    router.replace("/(tabs)/home");
  };

  const isValidPassword = (password: string) => {
    if (!password || password.length < 6) {
      return false;
    }
    // Kiểm tra có chứa ít nhất chữ cái hoặc số
    const hasLetter = /[a-zA-Z]/.test(password);
    const hasNumber = /[0-9]/.test(password);
    return hasLetter || hasNumber;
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
          <Text style={styles.title}>Tạo mật khẩu</Text>

          {/* Instructions */}
          <Text style={styles.instructions}>
            Tạo mật khẩu gồm ít nhất 6 chữ cái hoặc chữ số. Bạn nên chọn mật khẩu thật khó đoán.
          </Text>

          {/* Password Input Field */}
          <View style={styles.passwordContainer}>
            <TextInput
              style={styles.input}
              placeholder="Mật khẩu"
              placeholderTextColor="#8A8D91"
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!showPassword}
              autoCapitalize="none"
              autoCorrect={false}
            />
            <TouchableOpacity
              onPress={() => setShowPassword(!showPassword)}
              style={styles.eyeButton}
              activeOpacity={0.8}
            >
              <Ionicons
                name={showPassword ? "eye-off" : "eye"}
                size={20}
                color="#8A8D91"
              />
            </TouchableOpacity>
          </View>

          {/* Continue Button */}
          <TouchableOpacity
            style={[
              styles.continueButton,
              (!password.trim() || !isValidPassword(password) || isLoading) && styles.continueButtonDisabled,
            ]}
            onPress={handleContinue}
            disabled={!password.trim() || !isValidPassword(password) || isLoading}
            activeOpacity={0.8}
          >
            {isLoading ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <Text style={styles.continueButtonText}>Tiếp</Text>
            )}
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
    backgroundColor: "#E8F4F8",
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
    color: "#65676B",
    marginBottom: 24,
    lineHeight: 24,
  },
  passwordContainer: {
    position: "relative",
    marginBottom: 32,
  },
  input: {
    height: 56,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#DDDFE2",
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingRight: 50,
    fontSize: 16,
    color: "#000000",
  },
  eyeButton: {
    position: "absolute",
    right: 16,
    top: 18,
    padding: 4,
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
    textDecorationLine: "underline",
  },
});

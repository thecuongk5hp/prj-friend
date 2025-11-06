import React, { useState, useCallback } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, SafeAreaView, ActivityIndicator, Alert } from "react-native";
import { useRouter, useFocusEffect } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useAuth } from "@/contexts/AuthContext";
import { authService } from "@/services/auth";

export default function HomeScreen() {
  const router = useRouter();
  const { login, user } = useAuth();
  const [emailOrPhone, setEmailOrPhone] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Clear input fields when screen is focused and user is not logged in
  useFocusEffect(
    useCallback(() => {
      if (!user) {
        setEmailOrPhone("");
        setPassword("");
        setShowPassword(false);
        setIsLoading(false);
      }
    }, [user])
  );

  const handleLogin = async () => {
    if (!emailOrPhone.trim() || !password.trim()) {
      Alert.alert("Lỗi", "Vui lòng nhập đầy đủ thông tin");
      return;
    }

    setIsLoading(true);
    try {
      const result = await authService.login({
        phoneOrEmail: emailOrPhone.trim(),
        password: password.trim(),
      });

      if (result.error) {
        Alert.alert("Lỗi đăng nhập", result.error || "Tài khoản hoặc mật khẩu không đúng");
        setIsLoading(false);
        return;
      }

      if (result.user) {
        await login(result.user);
        router.replace("/(tabs)/messages");
      } else {
        Alert.alert("Lỗi đăng nhập", "Tài khoản hoặc mật khẩu không đúng");
        setIsLoading(false);
      }
    } catch (error) {
      Alert.alert("Lỗi đăng nhập", "Tài khoản hoặc mật khẩu không đúng");
      setIsLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft} />
        <View style={styles.headerRight}>
          <TouchableOpacity style={styles.languageButton} activeOpacity={0.8}>
            <Text style={styles.languageText}>Tiếng Việt</Text>
            <Ionicons name="chevron-down" size={16} color="#65676B" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Logo */}
      <View style={styles.logoContainer}>
        <View style={styles.logoWrapper}>
          {/* Outer blue speech bubble border */}
          <View style={styles.logoOuterBorder}>
            {/* Inner white speech bubble */}
            <View style={styles.logoInnerBubble}>
              <Text style={styles.logoText}>Zalo</Text>
            </View>
          </View>
        </View>
      </View>

      {/* Input Fields */}
      <View style={styles.inputContainer}>
        <TextInput
          placeholder="Số di động hoặc email"
          value={emailOrPhone}
          onChangeText={setEmailOrPhone}
          style={styles.input}
          placeholderTextColor="#8A8D91"
          autoCapitalize="none"
          keyboardType="email-address"
        />

        <View style={styles.passwordContainer}>
          <TextInput
            placeholder="Mật khẩu"
            value={password}
            onChangeText={setPassword}
            secureTextEntry={!showPassword}
            style={styles.input}
            placeholderTextColor="#8A8D91"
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
      </View>

      {/* Login Button */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={[styles.loginButton, isLoading && styles.loginButtonDisabled]}
          onPress={handleLogin}
          activeOpacity={0.8}
          disabled={isLoading}
        >
          {isLoading ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <Text style={styles.loginButtonText}>Đăng nhập</Text>
          )}
        </TouchableOpacity>

        {/* Forgot Password Link */}
        <TouchableOpacity
          style={styles.forgotPasswordContainer}
          onPress={() => { }}
          activeOpacity={0.8}
        >
          <Text style={styles.forgotPasswordText}>Quên mật khẩu?</Text>
        </TouchableOpacity>
      </View>

      {/* Create Account Button */}
      <View style={styles.createAccountContainer}>
        <TouchableOpacity
          style={styles.createAccountButton}
          onPress={() => router.push("/(tabs)/register" as any)}
          activeOpacity={0.8}
        >
          <Text style={styles.createAccountText}>Tạo tài khoản mới</Text>
        </TouchableOpacity>
      </View>

      {/* Footer */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>Zalo</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 8,
  },
  headerLeft: {
    width: 40,
  },
  headerRight: {
    alignItems: "flex-end",
  },
  languageButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  languageText: {
    color: "#65676B",
    fontSize: 15,
    marginRight: 4,
  },
  logoContainer: {
    alignItems: "center",
    paddingTop: 40,
    paddingBottom: 32,
  },
  logoWrapper: {
    alignItems: "center",
    justifyContent: "center",
  },
  logoOuterBorder: {
    width: 100,
    height: 100,
    borderRadius: 20,
    backgroundColor: "#00A5FF",
    alignItems: "center",
    justifyContent: "center",
    padding: 8,
    // Create speech bubble tail effect
    shadowColor: "#00A5FF",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  logoInnerBubble: {
    width: "100%",
    height: "100%",
    borderRadius: 12,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  logoText: {
    color: "#00A5FF",
    fontSize: 24,
    fontWeight: "700",
    letterSpacing: -0.5,
  },
  inputContainer: {
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  input: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#DDDFE2",
    borderRadius: 8,
    paddingVertical: 14,
    paddingHorizontal: 16,
    fontSize: 16,
    color: "#1C1E21",
    marginBottom: 12,
  },
  passwordContainer: {
    position: "relative",
  },
  eyeButton: {
    position: "absolute",
    right: 16,
    top: 14,
    padding: 4,
  },
  buttonContainer: {
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  loginButton: {
    backgroundColor: "#00A5FF",
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },
  loginButtonDisabled: {
    opacity: 0.6,
  },
  loginButtonText: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "600",
  },
  forgotPasswordContainer: {
    alignItems: "center",
    paddingVertical: 8,
  },
  forgotPasswordText: {
    color: "#00A5FF",
    fontSize: 14,
  },
  createAccountContainer: {
    paddingHorizontal: 20,
    marginTop: "auto",
    marginBottom: 16,
  },
  createAccountButton: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#00A5FF",
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  createAccountText: {
    color: "#00A5FF",
    fontSize: 17,
    fontWeight: "600",
  },
  footer: {
    alignItems: "center",
    paddingBottom: 24,
  },
  footerText: {
    color: "#65676B",
    fontSize: 14,
    fontWeight: "500",
  },
});


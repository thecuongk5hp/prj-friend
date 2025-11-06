import { useRouter } from "expo-router";
import React from "react";
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function RegisterScreen() {
  const router = useRouter();

  const handleCreateAccount = () => {
    // Navigate to enter name screen
    router.push("/enter-name");
  };

  const handleFindAccount = () => {
    // Navigate to login screen
    router.replace("/(tabs)/home");
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <Ionicons name="arrow-back" size={24} color="#000000" />
          </TouchableOpacity>
        </View>

        {/* Title */}
        <Text style={styles.title}>Tham gia Zalo</Text>

        {/* Illustration */}
        <View style={styles.illustrationContainer}>
          <View style={styles.illustration}>
            {/* Desert photo frame - left */}
            <View style={styles.desertFrame}>
              <View style={styles.desertImage} />
            </View>

            {/* People photo frame - center */}
            <View style={styles.peopleFrame}>
              <View style={styles.peopleImage} />
            </View>

            {/* Heart icon - top left */}
            <View style={styles.heartIcon}>
              <Ionicons name="heart" size={40} color="#FFFFFF" />
            </View>

            {/* Cake icon - top center */}
            <View style={styles.cakeIcon}>
              <Ionicons name="cake" size={32} color="#FFFFFF" />
            </View>

            {/* Thumbs up icon - right */}
            <View style={styles.thumbsUpIcon}>
              <Ionicons name="thumbs-up" size={48} color="#FFFFFF" />
            </View>
          </View>
        </View>

        {/* Description Text */}
        <Text style={styles.description}>
          Hãy tạo tài khoản để kết nối với bạn bè, người thân và cộng đồng có chung sở thích.
        </Text>

        {/* Action Buttons */}
        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={styles.createAccountButton}
            onPress={handleCreateAccount}
            activeOpacity={0.8}
          >
            <Text style={styles.createAccountButtonText}>Tạo tài khoản mới</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.findAccountButton}
            onPress={handleFindAccount}
            activeOpacity={0.8}
          >
            <Text style={styles.findAccountButtonText}>Tìm tài khoản của tôi</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 40,
  },
  header: {
    paddingTop: 16,
    paddingHorizontal: 16,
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
    textAlign: "center",
    marginTop: 8,
    marginBottom: 32,
    paddingHorizontal: 20,
  },
  illustrationContainer: {
    alignItems: "center",
    marginBottom: 32,
    paddingHorizontal: 20,
  },
  illustration: {
    width: "100%",
    aspectRatio: 1.1,
    position: "relative",
    backgroundColor: "#FCE4EC",
    borderRadius: 16,
    overflow: "visible",
    minHeight: 300,
  },
  desertFrame: {
    position: "absolute",
    left: 16,
    top: 60,
    width: 90,
    height: 90,
    backgroundColor: "#FFFFFF",
    borderRadius: 8,
    padding: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    zIndex: 1,
  },
  desertImage: {
    flex: 1,
    backgroundColor: "#FFD54F",
    borderRadius: 4,
    // Simulate desert image with gradient effect
  },
  peopleFrame: {
    position: "absolute",
    left: "50%",
    top: "50%",
    marginLeft: -85,
    marginTop: -65,
    width: 170,
    height: 130,
    backgroundColor: "#FFD700",
    borderRadius: 8,
    padding: 6,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 5,
    zIndex: 2,
  },
  peopleImage: {
    flex: 1,
    backgroundColor: "#E1F5FE",
    borderRadius: 4,
    // Simulate people image
  },
  heartIcon: {
    position: "absolute",
    left: 20,
    top: 20,
    width: 65,
    height: 65,
    borderRadius: 32.5,
    backgroundColor: "#E91E63",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
    zIndex: 3,
  },
  cakeIcon: {
    position: "absolute",
    left: "50%",
    top: 20,
    marginLeft: -18,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#4CAF50",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
    zIndex: 3,
  },
  thumbsUpIcon: {
    position: "absolute",
    right: 20,
    top: 70,
    width: 75,
    height: 75,
    borderRadius: 37.5,
    backgroundColor: "#2196F3",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
    zIndex: 3,
  },
  description: {
    fontSize: 16,
    color: "#000000",
    textAlign: "center",
    lineHeight: 24,
    paddingHorizontal: 40,
    marginBottom: 40,
  },
  buttonContainer: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  createAccountButton: {
    backgroundColor: "#00A5FF",
    borderRadius: 8,
    paddingVertical: 16,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },
  createAccountButtonText: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "600",
  },
  findAccountButton: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#DDDFE2",
    borderRadius: 8,
    paddingVertical: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  findAccountButtonText: {
    color: "#65676B",
    fontSize: 17,
    fontWeight: "600",
  },
});


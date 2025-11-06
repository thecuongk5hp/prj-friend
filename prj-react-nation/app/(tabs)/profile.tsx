import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Alert,
  Image,
  Modal,
  TextInput,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useAuth } from "@/contexts/AuthContext";
import { useRouter } from "expo-router";
import { authService } from "@/services/auth";
import * as ImagePicker from "expo-image-picker";

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const { user, logout, updateUser } = useAuth();
  const router = useRouter();
  const [showPhoneModal, setShowPhoneModal] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState("");
  const [isUpdatingPhone, setIsUpdatingPhone] = useState(false);
  const [isUpdatingAvatar, setIsUpdatingAvatar] = useState(false);

  const handleSwitchAccount = async () => {
    Alert.alert(
      "Chuyển tài khoản",
      "Bạn có muốn đăng xuất và đăng nhập với tài khoản khác không?",
      [
        {
          text: "Hủy",
          style: "cancel",
        },
        {
          text: "Chuyển tài khoản",
          onPress: async () => {
            try {
              await logout();
              router.replace("/(tabs)/home");
            } catch (error) {
              Alert.alert("Lỗi", "Không thể chuyển tài khoản");
            }
          },
        },
      ]
    );
  };

  const handleLogout = async () => {
    Alert.alert(
      "Đăng xuất",
      "Bạn có chắc chắn muốn đăng xuất?",
      [
        {
          text: "Hủy",
          style: "cancel",
        },
        {
          text: "Đăng xuất",
          style: "destructive",
          onPress: async () => {
            try {
              await logout();
              router.replace("/(tabs)/home");
            } catch (error) {
              Alert.alert("Lỗi", "Không thể đăng xuất");
            }
          },
        },
      ]
    );
  };

  const handleChangeAvatar = () => {
    Alert.alert(
      "Đổi ảnh đại diện",
      "Chọn nguồn ảnh",
      [
        {
          text: "Hủy",
          style: "cancel",
        },
        {
          text: "Chọn từ thư viện",
          onPress: async () => {
            try {
              const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
              if (status !== "granted") {
                Alert.alert("Quyền truy cập", "Cần quyền truy cập thư viện ảnh");
                return;
              }

              const result = await ImagePicker.launchImageLibraryAsync({
                mediaTypes: ImagePicker.MediaTypeOptions.Images,
                allowsEditing: true,
                aspect: [1, 1],
                quality: 0.8,
              });

              if (!result.canceled && result.assets[0]) {
                await updateAvatar(result.assets[0].uri);
              }
            } catch (error) {
              Alert.alert("Lỗi", "Không thể chọn ảnh");
            }
          },
        },
        {
          text: "Chụp ảnh",
          onPress: async () => {
            try {
              const { status } = await ImagePicker.requestCameraPermissionsAsync();
              if (status !== "granted") {
                Alert.alert("Quyền truy cập", "Cần quyền truy cập camera");
                return;
              }

              const result = await ImagePicker.launchCameraAsync({
                allowsEditing: true,
                aspect: [1, 1],
                quality: 0.8,
              });

              if (!result.canceled && result.assets[0]) {
                await updateAvatar(result.assets[0].uri);
              }
            } catch (error) {
              Alert.alert("Lỗi", "Không thể chụp ảnh");
            }
          },
        },
      ]
    );
  };

  const updateAvatar = async (avatarUri: string) => {
    if (!user?.id) {
      Alert.alert("Lỗi", "Không tìm thấy thông tin người dùng");
      return;
    }

    setIsUpdatingAvatar(true);
    try {
      const result = await authService.updateAvatar(user.id, avatarUri);

      if (result.error) {
        Alert.alert("Lỗi", result.error);
        setIsUpdatingAvatar(false);
        return;
      }

      if (result.user) {
        await updateUser(result.user);
        Alert.alert("Thành công", "Ảnh đại diện đã được cập nhật thành công!");
      }
    } catch (error) {
      Alert.alert("Lỗi", "Không thể cập nhật ảnh đại diện");
    } finally {
      setIsUpdatingAvatar(false);
    }
  };

  const getAvatarInitial = () => {
    if (user?.fullname) {
      return user.fullname.charAt(0).toUpperCase();
    }
    return "U";
  };

  const handleLinkPhone = () => {
    setPhoneNumber(user?.phone || "");
    setShowPhoneModal(true);
  };

  const handleUpdatePhone = async () => {
    if (!phoneNumber.trim()) {
      Alert.alert("Lỗi", "Vui lòng nhập số điện thoại");
      return;
    }

    // Validate phone number format (10-11 digits)
    const phoneRegex = /^[0-9]{10,11}$/;
    if (!phoneRegex.test(phoneNumber.trim())) {
      Alert.alert("Lỗi", "Số điện thoại không hợp lệ. Vui lòng nhập 10-11 chữ số");
      return;
    }

    if (!user?.id) {
      Alert.alert("Lỗi", "Không tìm thấy thông tin người dùng");
      return;
    }

    setIsUpdatingPhone(true);
    try {
      const result = await authService.updatePhone(user.id, phoneNumber.trim());

      if (result.error) {
        Alert.alert("Lỗi", result.error);
        setIsUpdatingPhone(false);
        return;
      }

      if (result.user) {
        await updateUser(result.user);
        Alert.alert("Thành công", "Số điện thoại đã được cập nhật thành công!");
        setShowPhoneModal(false);
        setPhoneNumber("");
      }
    } catch (error) {
      Alert.alert("Lỗi", "Không thể cập nhật số điện thoại");
    } finally {
      setIsUpdatingPhone(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingTop: insets.top }}>
        {/* User Profile Section */}
        <View style={styles.profileSection}>
          <TouchableOpacity onPress={handleChangeAvatar} style={styles.avatarContainer}>
            {user?.avatar ? (
              <Image source={{ uri: user.avatar }} style={styles.avatar} />
            ) : (
              <View style={styles.avatarPlaceholder}>
                <Text style={styles.avatarText}>{getAvatarInitial()}</Text>
              </View>
            )}
          </TouchableOpacity>

          <View style={styles.profileInfo}>
            <Text style={styles.userName}>{user?.fullname || "Người dùng"}</Text>
            <Text style={styles.viewProfileText}>Xem trang cá nhân</Text>
          </View>

          <TouchableOpacity style={styles.addFriendButton}>
            <Ionicons name="person-add" size={24} color="#00a5ff" />
          </TouchableOpacity>
        </View>

        {/* Menu Section 1 */}
        <View style={styles.menuSection}>
          <TouchableOpacity style={styles.menuItem} activeOpacity={0.7}>
            <View style={styles.menuIconContainer}>
              <Ionicons name="wallet" size={24} color="#00a5ff" />
            </View>
            <View style={styles.menuContent}>
              <Text style={styles.menuTitle}>VÍ QR</Text>
              <Text style={styles.menuDescription}>Lưu trữ và xuất trình các mã QR quan trọng</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem} activeOpacity={0.7}>
            <View style={styles.menuIconContainer}>
              <Ionicons name="cloud" size={24} color="#00a5ff" />
            </View>
            <View style={styles.menuContent}>
              <Text style={styles.menuTitle}>Cloud của tôi</Text>
              <Text style={styles.menuDescription}>Lưu trữ các tin nhắn quan trọng</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem} activeOpacity={0.7}>
            <View style={styles.menuIconContainer}>
              <Ionicons name="time" size={24} color="#00a5ff" />
            </View>
            <View style={styles.menuContent}>
              <Text style={styles.menuTitle}>Quản lí dung lượng và bộ nhớ</Text>
              <Text style={styles.menuDescription}>Quản lí dung lượng và bộ nhớ</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Menu Section 2 */}
        <View style={styles.menuSection}>
          <TouchableOpacity style={styles.menuItem} activeOpacity={0.7} onPress={handleLinkPhone}>
            <View style={styles.menuIconContainer}>
              <Ionicons name="call" size={24} color="#00a5ff" />
            </View>
            <View style={styles.menuContent}>
              <Text style={styles.menuTitle}>Liên kết số điện thoại</Text>
              <Text style={styles.menuDescription}>
                {user?.phone ? `Đã liên kết: ${user.phone}` : "Liên kết số điện thoại để tìm bạn bè"}
              </Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem} activeOpacity={0.7} onPress={handleSwitchAccount}>
            <View style={styles.menuIconContainer}>
              <Ionicons name="swap-horizontal" size={24} color="#00a5ff" />
            </View>
            <View style={styles.menuContent}>
              <Text style={styles.menuTitle}>Chuyển tài khoản</Text>
              <Text style={styles.menuDescription}>Đăng xuất và đăng nhập với tài khoản khác</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem} activeOpacity={0.7}>
            <View style={styles.menuIconContainer}>
              <Ionicons name="shield-checkmark" size={24} color="#00a5ff" />
            </View>
            <View style={styles.menuContent}>
              <Text style={styles.menuTitle}>Tài khoản và bảo mật</Text>
              <Text style={styles.menuDescription}>Tài khoản và bảo mật</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem} activeOpacity={0.7}>
            <View style={styles.menuIconContainer}>
              <Ionicons name="lock-closed" size={24} color="#00a5ff" />
            </View>
            <View style={styles.menuContent}>
              <Text style={styles.menuTitle}>Quyền riêng tư</Text>
              <Text style={styles.menuDescription}>Quyền riêng tư</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Logout Button */}
        <View style={styles.logoutSection}>
          <TouchableOpacity style={styles.logoutButton} onPress={handleLogout} activeOpacity={0.7}>
            <Text style={styles.logoutText}>Đăng xuất</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Phone Link Modal */}
      <Modal
        visible={showPhoneModal}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setShowPhoneModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Liên kết số điện thoại</Text>
              <TouchableOpacity
                onPress={() => setShowPhoneModal(false)}
                style={styles.modalCloseButton}
              >
                <Ionicons name="close" size={24} color="#333" />
              </TouchableOpacity>
            </View>

            <Text style={styles.modalDescription}>
              Nhập số điện thoại của bạn để có thể tìm kiếm bạn bè bằng số điện thoại. Số điện thoại sẽ giúp bạn kết nối với bạn bè dễ dàng hơn.
            </Text>

            <TextInput
              style={styles.modalInput}
              placeholder="Số điện thoại (10-11 chữ số)"
              placeholderTextColor="#999"
              value={phoneNumber}
              onChangeText={setPhoneNumber}
              keyboardType="phone-pad"
              maxLength={11}
            />

            <TouchableOpacity
              style={[styles.modalButton, isUpdatingPhone && styles.modalButtonDisabled]}
              onPress={handleUpdatePhone}
              disabled={isUpdatingPhone}
            >
              <Text style={styles.modalButtonText}>
                {isUpdatingPhone ? "Đang cập nhật..." : "Cập nhật"}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  scrollView: {
    flex: 1,
  },
  profileSection: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  avatarContainer: {
    marginRight: 12,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
  },
  avatarPlaceholder: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: "#e6e6e6",
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: {
    fontSize: 24,
    fontWeight: "700",
    color: "#333",
  },
  profileInfo: {
    flex: 1,
  },
  userName: {
    fontSize: 18,
    fontWeight: "700",
    color: "#333",
    marginBottom: 4,
  },
  viewProfileText: {
    fontSize: 14,
    color: "#999",
  },
  addFriendButton: {
    padding: 8,
  },
  menuSection: {
    backgroundColor: "#fff",
    marginTop: 12,
    borderTopWidth: 1,
    borderTopColor: "#f0f0f0",
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  menuIconContainer: {
    marginRight: 12,
  },
  menuContent: {
    flex: 1,
  },
  menuTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
    marginBottom: 4,
  },
  menuDescription: {
    fontSize: 14,
    color: "#999",
  },
  logoutSection: {
    paddingHorizontal: 16,
    paddingVertical: 24,
  },
  logoutButton: {
    backgroundColor: "#ef2336",
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  logoutText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#fff",
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "flex-end",
  },
  modalContent: {
    backgroundColor: "#fff",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
    paddingBottom: 40,
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#333",
  },
  modalCloseButton: {
    padding: 4,
  },
  modalDescription: {
    fontSize: 14,
    color: "#666",
    marginBottom: 20,
    lineHeight: 20,
  },
  modalInput: {
    height: 50,
    backgroundColor: "#f5f5f5",
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    paddingHorizontal: 16,
    fontSize: 16,
    color: "#333",
    marginBottom: 20,
  },
  modalButton: {
    backgroundColor: "#00a5ff",
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  modalButtonDisabled: {
    backgroundColor: "#ccc",
    opacity: 0.6,
  },
  modalButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});

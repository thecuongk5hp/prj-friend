import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Image,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useAuth } from "@/contexts/AuthContext";

export default function JournalScreen() {
  const insets = useSafeAreaInsets();
  const { user } = useAuth();
  const [searchQuery, setSearchQuery] = useState("");

  const getAvatarInitial = () => {
    if (user?.fullname) {
      return user.fullname.charAt(0).toUpperCase();
    }
    return "U";
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header với Search Bar */}
      <View style={[styles.headerContainer, { paddingTop: insets.top }]}>
        <View style={styles.header}>
          <View style={styles.searchBar}>
            <Ionicons name="search" size={18} color="#999" style={styles.searchIcon} />
            <TextInput
              style={styles.searchInput}
              placeholder="Tìm kiếm"
              placeholderTextColor="#999"
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
          </View>
          <View style={styles.headerRight}>
            <TouchableOpacity style={styles.headerIcon}>
              <Ionicons name="create-outline" size={22} color="#333" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.headerIcon}>
              <Ionicons name="notifications-outline" size={22} color="#333" />
            </TouchableOpacity>
          </View>
        </View>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Profile và Status Update Section */}
        <View style={styles.profileSection}>
          <View style={styles.profileContainer}>
            <View style={styles.avatarContainer}>
              {user?.avatar ? (
                <Image source={{ uri: user.avatar }} style={styles.avatar} />
              ) : (
                <View style={styles.avatarPlaceholder}>
                  <Text style={styles.avatarText}>{getAvatarInitial()}</Text>
                </View>
              )}
            </View>
            <Text style={styles.statusPrompt}>Hôm nay bạn thế nào ?</Text>
          </View>

          <View style={styles.actionButtons}>
            <TouchableOpacity style={styles.actionButton} activeOpacity={0.7}>
              <View style={[styles.actionButtonIcon, { backgroundColor: "#34C759" }]}>
                <Ionicons name="camera" size={20} color="#fff" />
              </View>
              <Text style={styles.actionButtonText}>Đăng ảnh</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionButton} activeOpacity={0.7}>
              <View style={[styles.actionButtonIcon, { backgroundColor: "#FF2D55" }]}>
                <Ionicons name="videocam" size={20} color="#fff" />
              </View>
              <Text style={styles.actionButtonText}>Đăng video</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionButton} activeOpacity={0.7}>
              <View style={[styles.actionButtonIcon, { backgroundColor: "#007AFF" }]}>
                <Ionicons name="images" size={20} color="#fff" />
              </View>
              <Text style={styles.actionButtonText}>Tạo album</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Khoảnh khắc Section */}
        <View style={styles.momentsSection}>
          <Text style={styles.sectionTitle}>Khoảnh khắc</Text>
          <View style={styles.momentsContainer}>
            <View style={styles.momentThumbnail}>
              {user?.avatar ? (
                <Image source={{ uri: user.avatar }} style={styles.momentImage} />
              ) : (
                <View style={styles.momentImagePlaceholder}>
                  <Ionicons name="person" size={40} color="#999" />
                </View>
              )}
              <TouchableOpacity style={styles.createMomentButton} activeOpacity={0.7}>
                <View style={styles.createMomentIcon}>
                  <Ionicons name="add" size={20} color="#fff" />
                </View>
                <Text style={styles.createMomentText}>Tạo mới</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* News Feed */}
        <View style={styles.feedSection}>
          <View style={styles.postCard}>
            {/* Post Header */}
            <View style={styles.postHeader}>
              <View style={styles.postHeaderLeft}>
                <View style={styles.postAvatar}>
                  <Text style={styles.postAvatarText}>BÁO</Text>
                  <Text style={styles.postAvatarText}>MỚI</Text>
                </View>
                <View style={styles.postInfo}>
                  <Text style={styles.postAuthor}>Báo Mới</Text>
                  <Text style={styles.postSponsored}>Được tài trợ</Text>
                </View>
              </View>
              <TouchableOpacity>
                <Ionicons name="ellipsis-horizontal" size={20} color="#999" />
              </TouchableOpacity>
            </View>

            {/* Post Content */}
            <View style={styles.postContent}>
              <View style={styles.postImageContainer}>
                <View style={styles.postImagePlaceholder}>
                  <Ionicons name="image" size={60} color="#ccc" />
                  <Text style={styles.postImageText}>Hình ảnh bài viết</Text>
                </View>
                <View style={styles.postImageBanner}>
                  <Text style={styles.postBannerText}>#MỘT NỮA LÀ TRẺ EM</Text>
                  <Text style={styles.postBannerSubtext}>
                    Phát hiện hơn 300 bộ xương dưới nền quán bar đang xây
                  </Text>
                </View>
              </View>
              <Text style={styles.postDescription}>
                Một nữa là của trẻ em. Chuyện gì đang xảy ra?
              </Text>
              <TouchableOpacity style={styles.listenButton} activeOpacity={0.7}>
                <Ionicons name="play-circle" size={20} color="#007AFF" />
                <Text style={styles.listenButtonText}>Nghe ngay</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  headerContainer: {
    backgroundColor: "#fff",
    paddingBottom: 8,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 12,
  },
  searchBar: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f0f0f0",
    borderRadius: 24,
    paddingHorizontal: 16,
    height: 40,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: "#333",
    padding: 0,
  },
  headerRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  headerIcon: {
    padding: 4,
  },
  scrollView: {
    flex: 1,
  },
  profileSection: {
    paddingHorizontal: 16,
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  profileContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },
  avatarContainer: {
    marginRight: 12,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
  },
  avatarPlaceholder: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "#e6e6e6",
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: {
    fontSize: 24,
    fontWeight: "700",
    color: "#333",
  },
  statusPrompt: {
    flex: 1,
    fontSize: 16,
    color: "#666",
  },
  actionButtons: {
    flexDirection: "row",
    justifyContent: "space-around",
  },
  actionButton: {
    alignItems: "center",
  },
  actionButtonIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
  },
  actionButtonText: {
    fontSize: 12,
    color: "#333",
  },
  momentsSection: {
    paddingHorizontal: 16,
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#333",
    marginBottom: 16,
  },
  momentsContainer: {
    flexDirection: "row",
  },
  momentThumbnail: {
    width: 120,
    height: 160,
    borderRadius: 12,
    backgroundColor: "#f5f5f5",
    overflow: "hidden",
    position: "relative",
  },
  momentImage: {
    width: "100%",
    height: "100%",
  },
  momentImagePlaceholder: {
    width: "100%",
    height: "100%",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#e6e6e6",
  },
  createMomentButton: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "#007AFF",
    paddingVertical: 8,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
  },
  createMomentIcon: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: "rgba(255, 255, 255, 0.3)",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 6,
  },
  createMomentText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "600",
  },
  feedSection: {
    paddingHorizontal: 16,
    paddingVertical: 20,
  },
  postCard: {
    backgroundColor: "#fff",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#e6e6e6",
    overflow: "hidden",
  },
  postHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  postHeaderLeft: {
    flexDirection: "row",
    alignItems: "center",
  },
  postAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#ef2336",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 8,
  },
  postAvatarText: {
    fontSize: 10,
    fontWeight: "700",
    color: "#fff",
    lineHeight: 12,
  },
  postInfo: {
    flex: 1,
  },
  postAuthor: {
    fontSize: 14,
    fontWeight: "600",
    color: "#333",
  },
  postSponsored: {
    fontSize: 12,
    color: "#999",
  },
  postContent: {
    padding: 12,
  },
  postImageContainer: {
    position: "relative",
    marginBottom: 12,
    borderRadius: 8,
    overflow: "hidden",
  },
  postImagePlaceholder: {
    height: 200,
    backgroundColor: "#f5f5f5",
    alignItems: "center",
    justifyContent: "center",
  },
  postImageText: {
    fontSize: 14,
    color: "#999",
    marginTop: 8,
  },
  postImageBanner: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "#007AFF",
    padding: 12,
  },
  postBannerText: {
    fontSize: 14,
    fontWeight: "700",
    color: "#fff",
    marginBottom: 4,
  },
  postBannerSubtext: {
    fontSize: 12,
    color: "#fff",
  },
  postDescription: {
    fontSize: 14,
    color: "#333",
    marginBottom: 12,
    lineHeight: 20,
  },
  listenButton: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
  },
  listenButtonText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#007AFF",
    marginLeft: 6,
  },
});

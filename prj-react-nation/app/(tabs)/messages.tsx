import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Image,
  Alert,
  ActivityIndicator,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useAuth } from "@/contexts/AuthContext";
import { messageService, Conversation } from "@/services/message";

interface ConversationItem extends Conversation {
  avatarType?: "icon" | "image" | "group";
  iconName?: string;
  iconColor?: string;
  isVerified?: boolean;
  mentions?: number;
}

export default function MessagesScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { user } = useAuth();
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState<"priority" | "other">("priority");
  const [conversations, setConversations] = useState<ConversationItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (user?.id) {
      loadConversations();
    } else {
      setIsLoading(false);
    }
  }, [user?.id]);

  const loadConversations = async () => {
    if (!user?.id) return;
    
    setIsLoading(true);
    try {
      const result = await messageService.getConversations(user.id);
      if (result.error) {
        Alert.alert("Lỗi", result.error);
        setConversations([]);
      } else if (result.data) {
        // Convert to ConversationItem format
        const formattedConversations: ConversationItem[] = result.data.map((conv) => ({
          ...conv,
          avatarType: conv.avatar ? "image" : undefined,
        }));
        setConversations(formattedConversations);
      }
    } catch (error) {
      Alert.alert("Lỗi", "Không thể tải danh sách cuộc trò chuyện");
      setConversations([]);
    } finally {
      setIsLoading(false);
    }
  };

  const renderAvatar = (item: ConversationItem) => {
    // If has avatar URL, show image
    if (item.avatar) {
      return (
        <View style={styles.imageAvatar}>
          <Image source={{ uri: item.avatar }} style={styles.avatarImage} />
        </View>
      );
    }

    // Default: show initial letter
    const initial = item.name.charAt(0).toUpperCase();
    return (
      <View style={styles.imageAvatar}>
        <View style={styles.avatarPlaceholder}>
          <Text style={styles.avatarText}>{initial}</Text>
        </View>
      </View>
    );
  };

  const handleConversationPress = (item: ConversationItem) => {
    // Navigate to chat screen
    // router.push(`/chat/${item.id}`);
  };

  const handleDeleteConversation = async (item: ConversationItem) => {
    if (!user?.id) {
      Alert.alert("Lỗi", "Không tìm thấy thông tin người dùng");
      return;
    }

    Alert.alert(
      "Xóa cuộc trò chuyện",
      `Bạn có chắc chắn muốn xóa cuộc trò chuyện với "${item.name}"? Tin nhắn sẽ bị xóa vĩnh viễn và không thể khôi phục.`,
      [
        {
          text: "Hủy",
          style: "cancel",
        },
        {
          text: "Xóa",
          style: "destructive",
          onPress: async () => {
            try {
              const result = await messageService.deleteConversation(user.id, item.userId);
              
              if (result.error) {
                Alert.alert("Lỗi", result.error);
                return;
              }

              // Reload conversations after deletion
              await loadConversations();
            } catch (error) {
              Alert.alert("Lỗi", "Không thể xóa cuộc trò chuyện");
            }
          },
        },
      ]
    );
  };

  const handleLongPress = (item: ConversationItem) => {
    Alert.alert(
      item.name,
      "Chọn hành động",
      [
        {
          text: "Xóa cuộc trò chuyện",
          style: "destructive",
          onPress: () => handleDeleteConversation(item),
        },
        {
          text: "Hủy",
          style: "cancel",
        },
      ]
    );
  };

  // Filter conversations based on search query
  const filteredConversations = conversations.filter((item) => {
    if (!searchQuery.trim()) return true;
    const query = searchQuery.toLowerCase();
    return item.name.toLowerCase().includes(query) || item.lastMessage.toLowerCase().includes(query);
  });

  return (
    <SafeAreaView style={styles.container}>
      {/* Header with Search Bar */}
      <View style={[styles.headerContainer, { paddingTop: insets.top }]}>
        <View style={styles.header}>
          {/* Search Bar */}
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

          {/* Right Icons */}
          <View style={styles.headerRight}>
            <TouchableOpacity style={styles.headerIcon}>
              <Ionicons name="qr-code-outline" size={22} color="#333" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.headerIcon}>
              <Ionicons name="add" size={24} color="#333" />
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {/* Tabs */}
      <View style={styles.tabsContainer}>
        <View style={styles.tabs}>
          <TouchableOpacity
            style={styles.tab}
            onPress={() => setActiveTab("priority")}
          >
            <Text style={[styles.tabText, activeTab === "priority" && styles.tabTextActive]}>
              Ưu tiên
            </Text>
            {activeTab === "priority" && <View style={styles.tabUnderline} />}
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.tab}
            onPress={() => setActiveTab("other")}
          >
            <Text style={[styles.tabText, activeTab === "other" && styles.tabTextActive]}>
              Khác
            </Text>
            <View style={styles.tabBadge}>
              <View style={styles.tabBadgeDot} />
            </View>
          </TouchableOpacity>
          <TouchableOpacity style={styles.filterIcon}>
            <Ionicons name="options-outline" size={20} color="#666" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Conversation List */}
      {isLoading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#00a5ff" />
          <Text style={styles.loadingText}>Đang tải...</Text>
        </View>
      ) : filteredConversations.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Ionicons name="chatbubbles-outline" size={64} color="#ccc" />
          <Text style={styles.emptyText}>Chưa có cuộc trò chuyện nào</Text>
          <Text style={styles.emptySubtext}>Bắt đầu nhắn tin với bạn bè của bạn</Text>
        </View>
      ) : (
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {filteredConversations.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={styles.conversationItem}
            activeOpacity={0.7}
            onPress={() => handleConversationPress(item)}
            onLongPress={() => handleLongPress(item)}
          >
            {renderAvatar(item)}

            <View style={styles.conversationContent}>
              <View style={styles.conversationHeader}>
                <Text style={styles.conversationName} numberOfLines={1}>
                  {item.name}
                </Text>
                {item.time && <Text style={styles.timeText}>{item.time}</Text>}
              </View>
              <Text style={styles.lastMessage} numberOfLines={1}>
                {item.lastMessage}
              </Text>
            </View>
          </TouchableOpacity>
          ))}
        </ScrollView>
      )}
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
    gap: 16,
  },
  headerIcon: {
    padding: 4,
  },
  tabsContainer: {
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#e5e5e5",
  },
  tabs: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 0,
  },
  tab: {
    paddingVertical: 14,
    paddingHorizontal: 8,
    marginRight: 24,
    position: "relative",
  },
  tabText: {
    fontSize: 15,
    color: "#666",
    fontWeight: "500",
  },
  tabTextActive: {
    color: "#00a5ff",
    fontWeight: "600",
  },
  tabUnderline: {
    position: "absolute",
    bottom: 0,
    left: 8,
    right: 8,
    height: 2,
    backgroundColor: "#00a5ff",
  },
  tabBadge: {
    position: "absolute",
    top: 10,
    right: 0,
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#ef2336",
  },
  tabBadgeDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#ef2336",
  },
  filterIcon: {
    marginLeft: "auto",
    padding: 8,
  },
  scrollView: {
    flex: 1,
    backgroundColor: "#fff",
  },
  scrollContent: {
    paddingBottom: 20,
  },
  conversationItem: {
    flexDirection: "row",
    paddingHorizontal: 16,
    paddingVertical: 14,
    alignItems: "center",
  },
  avatarWrapper: {
    position: "relative",
  },
  iconAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
  },
  imageAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#e6e6e6",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
  avatarImage: {
    width: 48,
    height: 48,
    borderRadius: 24,
  },
  avatarPlaceholder: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#00a5ff",
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: {
    fontSize: 20,
    fontWeight: "700",
    color: "#fff",
  },
  verifiedBadge: {
    position: "absolute",
    bottom: 0,
    right: 0,
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: "#FFD700",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: "#fff",
  },
  groupAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#e6e6e6",
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },
  groupAvatarOverlay: {
    position: "absolute",
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#007AFF",
    alignItems: "center",
    justifyContent: "center",
  },
  groupAvatarText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
  },
  groupAvatarBadge: {
    position: "absolute",
    bottom: -2,
    right: -2,
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: "#ef2336",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: "#fff",
  },
  groupAvatarBadgeText: {
    color: "#fff",
    fontSize: 9,
    fontWeight: "700",
  },
  conversationContent: {
    flex: 1,
    marginLeft: 12,
    justifyContent: "center",
  },
  conversationHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 4,
  },
  conversationName: {
    fontSize: 16,
    fontWeight: "600",
    color: "#000",
    flex: 1,
  },
  timeText: {
    fontSize: 13,
    color: "#999",
    marginLeft: 8,
  },
  mentionBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#00a5ff",
    borderRadius: 10,
    paddingHorizontal: 6,
    paddingVertical: 2,
    gap: 2,
  },
  mentionBadgeText: {
    color: "#fff",
    fontSize: 10,
    fontWeight: "700",
  },
  lastMessage: {
    fontSize: 14,
    color: "#999",
  },
  unreadBadge: {
    marginLeft: 8,
  },
  unreadDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#ef2336",
  },
  loadingContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 40,
  },
  loadingText: {
    marginTop: 12,
    fontSize: 14,
    color: "#999",
  },
  emptyContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 60,
    paddingHorizontal: 40,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: "600",
    color: "#333",
    marginTop: 16,
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    color: "#999",
    textAlign: "center",
  },
});
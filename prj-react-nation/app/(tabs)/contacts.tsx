import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useAuth } from "@/contexts/AuthContext";
import { friendService, FriendUser } from "@/services/friend";

interface Contact {
  id: string;
  name: string;
  avatar?: string;
}

// Group contacts by first letter
const groupContactsByLetter = (contacts: Contact[]) => {
  const grouped: { [key: string]: Contact[] } = {};
  contacts.forEach((contact) => {
    const firstLetter = contact.name.charAt(0).toUpperCase();
    if (!grouped[firstLetter]) {
      grouped[firstLetter] = [];
    }
    grouped[firstLetter].push(contact);
  });
  return grouped;
};

const getAlphabetList = () => {
  return ["Q", "A", "B", "C", "D", "H", "I", "K", "L", "M", "N", "P", "Q", "R", "T", "V", "Z", "#"];
};

export default function ContactsScreen() {
  const insets = useSafeAreaInsets();
  const { user } = useAuth();
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState<"friends" | "groups" | "oa">("friends");
  const [activeFilter, setActiveFilter] = useState<"all" | "recent">("all");
  
  // State for friends list
  const [friends, setFriends] = useState<FriendUser[]>([]);
  const [isLoadingFriends, setIsLoadingFriends] = useState(false);
  const [searchResult, setSearchResult] = useState<FriendUser | null>(null);
  const [isSearching, setIsSearching] = useState(false);

  // Load friends list when component mounts or filter changes
  useEffect(() => {
    if (activeTab === "friends" && user?.id) {
      loadFriends();
    }
  }, [activeTab, activeFilter, user?.id]);

  const loadFriends = async () => {
    if (!user?.id) return;
    
    setIsLoadingFriends(true);
    try {
      const result = await friendService.getFriendList(user.id);
      if (result.error) {
        Alert.alert("Lỗi", result.error);
      } else if (result.data) {
        setFriends(result.data);
      }
    } catch (error) {
      Alert.alert("Lỗi", "Không thể tải danh sách bạn bè");
    } finally {
      setIsLoadingFriends(false);
    }
  };

  const handleSearch = async () => {
    if (!searchQuery.trim()) {
      setSearchResult(null);
      return;
    }

    setIsSearching(true);
    try {
      const result = await friendService.searchByPhone(searchQuery.trim());
      if (result.error) {
        Alert.alert("Lỗi", result.error);
        setSearchResult(null);
      } else if (result.data) {
        setSearchResult(result.data);
      }
    } catch (error) {
      Alert.alert("Lỗi", "Không thể tìm kiếm bạn bè");
      setSearchResult(null);
    } finally {
      setIsSearching(false);
    }
  };

  const handleSendFriendRequest = async (toUserId: number) => {
    if (!user?.id) {
      Alert.alert("Lỗi", "Vui lòng đăng nhập");
      return;
    }

    try {
      const result = await friendService.sendFriendRequest(user.id, toUserId);
      if (result.error) {
        Alert.alert("Lỗi", result.error);
      } else {
        Alert.alert("Thành công", "Đã gửi lời mời kết bạn");
        setSearchResult(null);
        setSearchQuery("");
      }
    } catch (error) {
      Alert.alert("Lỗi", "Không thể gửi lời mời kết bạn");
    }
  };

  // Convert friends to contacts format for display
  const contacts: Contact[] = friends.map((friend) => ({
    id: friend.id.toString(),
    name: friend.fullname,
    avatar: friend.avatar,
  }));

  const filteredContacts = contacts.filter((contact) =>
    contact.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const groupedContacts = groupContactsByLetter(filteredContacts);
  const sortedGroups = Object.keys(groupedContacts).sort();

  const alphabetList = getAlphabetList();

  return (
    <SafeAreaView style={styles.container}>
      {/* Header với Search Bar */}
      <View style={[styles.headerContainer, { paddingTop: insets.top }]}>
        <View style={styles.header}>
          <View style={styles.searchBar}>
            <Ionicons name="search" size={18} color="#999" style={styles.searchIcon} />
            <TextInput
              style={styles.searchInput}
              placeholder="Tìm bạn bè, tin nhắn...."
              placeholderTextColor="#999"
              value={searchQuery}
              onChangeText={setSearchQuery}
              onSubmitEditing={handleSearch}
            />
            {isSearching ? (
              <ActivityIndicator size="small" color="#999" style={styles.loadingIndicator} />
            ) : (
              <TouchableOpacity style={styles.addButton} onPress={handleSearch}>
                <Ionicons name="person-add" size={22} color="#333" />
              </TouchableOpacity>
            )}
          </View>
        </View>
      </View>

      {/* Tabs */}
      <View style={styles.tabsContainer}>
        <TouchableOpacity
          style={[styles.tab, activeTab === "friends" && styles.tabActive]}
          onPress={() => setActiveTab("friends")}
        >
          <Text style={[styles.tabText, activeTab === "friends" && styles.tabTextActive]}>
            BẠN BÈ
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === "groups" && styles.tabActive]}
          onPress={() => setActiveTab("groups")}
        >
          <Text style={[styles.tabText, activeTab === "groups" && styles.tabTextActive]}>NHÓM</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === "oa" && styles.tabActive]}
          onPress={() => setActiveTab("oa")}
        >
          <Text style={[styles.tabText, activeTab === "oa" && styles.tabTextActive]}>OA</Text>
        </TouchableOpacity>
      </View>

      {/* Content based on active tab */}
      {activeTab === "friends" ? (
        <>
          {/* Action Items */}
          <View style={styles.actionsContainer}>
            <TouchableOpacity style={styles.actionItem}>
              <View style={styles.actionIconContainer}>
                <Ionicons name="people" size={20} color="#333" />
                <Ionicons name="add" size={14} color="#333" style={styles.actionIconOverlay} />
              </View>
              <Text style={styles.actionText}>Lời mời kết bạn</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionItem}>
              <View style={styles.actionIconContainer}>
                <Ionicons name="person" size={20} color="#333" />
                <View style={styles.phoneOutline}>
                  <Ionicons name="phone-portrait" size={12} color="#333" />
                </View>
              </View>
              <Text style={styles.actionText}>Danh bạ máy</Text>
              <Text style={styles.actionSubtext}>Các liên hệ có dùng Zalo</Text>
            </TouchableOpacity>
          </View>

          {/* Search Result */}
          {searchResult && (
            <View style={styles.searchResultContainer}>
              <View style={styles.searchResultItem}>
                <View style={styles.avatar}>
                  {searchResult.avatar ? (
                    <Text style={styles.avatarText}>{searchResult.fullname.charAt(0)}</Text>
                  ) : (
                    <Ionicons name="person" size={24} color="#999" />
                  )}
                </View>
                <View style={styles.searchResultContent}>
                  <Text style={styles.contactName}>{searchResult.fullname}</Text>
                  <Text style={styles.searchResultPhone}>{searchResult.phone}</Text>
                </View>
                <TouchableOpacity
                  style={styles.addFriendButton}
                  onPress={() => handleSendFriendRequest(searchResult.id)}
                >
                  <Text style={styles.addFriendButtonText}>Thêm bạn</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}

          {/* Filter Buttons */}
          <View style={styles.filterContainer}>
            <TouchableOpacity
              style={[styles.filterButton, activeFilter === "all" && styles.filterButtonActive]}
              onPress={() => setActiveFilter("all")}
            >
              <Text style={[styles.filterText, activeFilter === "all" && styles.filterTextActive]}>
                Tất cả
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.filterButton, activeFilter === "recent" && styles.filterButtonActive]}
              onPress={() => setActiveFilter("recent")}
            >
              <Text style={[styles.filterText, activeFilter === "recent" && styles.filterTextActive]}>
                Mới truy cập
              </Text>
            </TouchableOpacity>
          </View>

          {/* Contacts List */}
          <View style={styles.listContainer}>
            {isLoadingFriends ? (
              <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color="#00a5ff" />
                <Text style={styles.loadingText}>Đang tải danh sách bạn bè...</Text>
              </View>
            ) : (
              <ScrollView
                style={styles.scrollView}
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
              >
                {sortedGroups.length === 0 ? (
                  <View style={styles.emptyContainer}>
                    <Text style={styles.emptyText}>Chưa có bạn bè nào</Text>
                  </View>
                ) : (
                  sortedGroups.map((letter) => (
                    <View key={letter} style={styles.letterGroup}>
                      <Text style={styles.letterHeader}>{letter}</Text>
                      {groupedContacts[letter].map((contact) => (
                        <TouchableOpacity key={contact.id} style={styles.contactItem} activeOpacity={0.7}>
                          <View style={styles.avatar}>
                            {contact.avatar ? (
                              <Text style={styles.avatarText}>{contact.name.charAt(0)}</Text>
                            ) : (
                              <Ionicons name="person" size={24} color="#999" />
                            )}
                          </View>
                          <Text style={styles.contactName}>{contact.name}</Text>
                          <View style={styles.contactActions}>
                            <TouchableOpacity style={styles.actionIcon}>
                              <Ionicons name="call-outline" size={20} color="#999" />
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.actionIcon}>
                              <Ionicons name="videocam-outline" size={20} color="#999" />
                            </TouchableOpacity>
                          </View>
                        </TouchableOpacity>
                      ))}
                    </View>
                  ))
                )}
              </ScrollView>
            )}

            {/* Alphabetical Scroll Index */}
            <View style={styles.alphabetIndex}>
              {alphabetList.map((letter, index) => (
                <TouchableOpacity key={index} style={styles.alphabetItem}>
                  <Text style={styles.alphabetText}>{letter}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </>
      ) : activeTab === "groups" ? (
        <ScrollView
          style={styles.groupsScrollView}
          contentContainerStyle={styles.groupsScrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Tạo nhóm mới - Primary Action */}
          <TouchableOpacity style={styles.createGroupButton} activeOpacity={0.7}>
            <View style={styles.createGroupIconContainer}>
              <Ionicons name="person-add" size={24} color="#00a5ff" />
            </View>
            <Text style={styles.createGroupText}>Tạo nhóm mới</Text>
          </TouchableOpacity>

          {/* Tạo nhóm mới - Options Section */}
          <View style={styles.createGroupSection}>
            <Text style={styles.sectionTitle}>Tạo nhóm mới</Text>
            <View style={styles.createGroupOptions}>
              <TouchableOpacity style={styles.createGroupOption} activeOpacity={0.7}>
                <View style={[styles.optionIcon, { backgroundColor: "#E8F4F8" }]}>
                  <Ionicons name="calendar" size={24} color="#00a5ff" />
                </View>
                <Text style={styles.optionText}>Lịch</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.createGroupOption} activeOpacity={0.7}>
                <View style={[styles.optionIcon, { backgroundColor: "#FFE8E8" }]}>
                  <Ionicons name="alarm" size={24} color="#ef2336" />
                </View>
                <Text style={styles.optionText}>Nhắc hẹn</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.createGroupOption} activeOpacity={0.7}>
                <View style={styles.offlineGroupIcon}>
                  <View style={styles.offlineGroupIconInner} />
                  <View style={styles.offlineGroupIconCircle} />
                </View>
                <Text style={styles.optionText}>Nhóm Offline</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Nhóm đang tham gia */}
          <View style={styles.groupsSection}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Nhóm đang tham gia</Text>
              <Text style={styles.sectionSubtitle}>Hoạt động cuối</Text>
            </View>
            {/* Empty state - groups list would go here */}
            <View style={styles.emptyGroupsContainer}>
              <Text style={styles.emptyGroupsText}>Chưa có nhóm nào</Text>
            </View>
          </View>
        </ScrollView>
      ) : (
        <ScrollView
          style={styles.groupsScrollView}
          contentContainerStyle={styles.groupsScrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Tìm thêm Official Account */}
          <TouchableOpacity style={styles.findMoreOAButton} activeOpacity={0.7}>
            <View style={styles.wifiIconContainer}>
              <Ionicons name="wifi" size={24} color="#9B59B6" />
            </View>
            <Text style={styles.findMoreOAText}>Tìm thêm Official Account</Text>
          </TouchableOpacity>

          {/* Official Account đang quan tâm */}
          <View style={styles.oaSection}>
            <Text style={styles.sectionTitle}>Official Account đang quan tâm</Text>

            {/* Danh sách Official Accounts */}
            <View style={styles.oaList}>
              <TouchableOpacity style={styles.oaItem} activeOpacity={0.7}>
                <View style={[styles.oaIcon, { backgroundColor: "#FF9800" }]}>
                  <Text style={styles.oaIconText}>BM</Text>
                </View>
                <View style={styles.oaContent}>
                  <Text style={styles.oaName}>Báo Mới</Text>
                  <Text style={styles.oaSubtext}>BÁO MỚI</Text>
                </View>
              </TouchableOpacity>

              <TouchableOpacity style={styles.oaItem} activeOpacity={0.7}>
                <View style={[styles.oaIcon, { backgroundColor: "#4CAF50" }]}>
                  <Ionicons name="game-controller" size={24} color="#fff" />
                </View>
                <Text style={styles.oaName}>Cộng đồng Game Online</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.oaItem} activeOpacity={0.7}>
                <View style={[styles.oaIcon, { backgroundColor: "#2196F3" }]}>
                  <Ionicons name="partly-sunny" size={24} color="#fff" />
                </View>
                <Text style={styles.oaName}>Thời Tiết</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.oaItem} activeOpacity={0.7}>
                <View style={[styles.oaIcon, { backgroundColor: "#2196F3" }]}>
                  <Ionicons name="qr-code" size={24} color="#fff" />
                </View>
                <Text style={styles.oaName}>Ví QR</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.oaItem} activeOpacity={0.7}>
                <View style={[styles.oaIcon, { backgroundColor: "#00a5ff" }]}>
                  <Text style={styles.zalopayText}>Z</Text>
                </View>
                <Text style={styles.oaName}>ZaloPay</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.oaItem} activeOpacity={0.7}>
                <View style={styles.zingMP3Icon}>
                  <View style={[styles.zingSegment, { backgroundColor: "#FF9800" }]} />
                  <View style={[styles.zingSegment, { backgroundColor: "#4CAF50" }]} />
                  <View style={[styles.zingSegment, { backgroundColor: "#2196F3" }]} />
                  <View style={[styles.zingSegment, { backgroundColor: "#E91E63" }]} />
                </View>
                <Text style={styles.oaName}>Zing MP3</Text>
              </TouchableOpacity>
            </View>
          </View>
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
  addButton: {
    marginLeft: 8,
    padding: 4,
  },
  loadingIndicator: {
    marginLeft: 8,
  },
  tabsContainer: {
    flexDirection: "row",
    backgroundColor: "#f8f9fa",
    borderBottomWidth: 1,
    borderBottomColor: "#e6e6e6",
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: "center",
  },
  tabActive: {
    backgroundColor: "#E8E8E8",
  },
  tabText: {
    fontSize: 14,
    fontWeight: "500",
    color: "#666",
  },
  tabTextActive: {
    color: "#333",
    fontWeight: "600",
  },
  actionsContainer: {
    backgroundColor: "#fff",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  actionItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
  },
  actionIconContainer: {
    position: "relative",
    marginRight: 12,
  },
  actionIconOverlay: {
    position: "absolute",
    bottom: -2,
    right: -2,
    backgroundColor: "#fff",
    borderRadius: 7,
  },
  phoneOutline: {
    position: "absolute",
    bottom: -4,
    right: -4,
    width: 16,
    height: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#333",
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
  actionText: {
    fontSize: 16,
    color: "#333",
    fontWeight: "500",
  },
  actionSubtext: {
    fontSize: 12,
    color: "#999",
    marginLeft: 8,
  },
  filterContainer: {
    flexDirection: "row",
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 8,
  },
  filterButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#e6e6e6",
  },
  filterButtonActive: {
    backgroundColor: "#E8E8E8",
    borderColor: "#E8E8E8",
  },
  filterText: {
    fontSize: 14,
    color: "#999",
    fontWeight: "500",
  },
  filterTextActive: {
    color: "#333",
    fontWeight: "600",
  },
  listContainer: {
    flex: 1,
    flexDirection: "row",
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 20,
  },
  letterGroup: {
    marginBottom: 8,
  },
  letterHeader: {
    fontSize: 18,
    fontWeight: "600",
    color: "#999",
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: "#f8f9fa",
  },
  contactItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#e6e6e6",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  contactName: {
    flex: 1,
    fontSize: 16,
    color: "#333",
    fontWeight: "500",
  },
  contactActions: {
    flexDirection: "row",
    gap: 16,
  },
  actionIcon: {
    padding: 4,
  },
  alphabetIndex: {
    position: "absolute",
    right: 0,
    top: 0,
    bottom: 0,
    paddingVertical: 8,
    paddingHorizontal: 4,
    justifyContent: "center",
    alignItems: "center",
  },
  alphabetItem: {
    paddingVertical: 2,
  },
  alphabetText: {
    fontSize: 11,
    color: "#666",
    fontWeight: "500",
  },
  // Groups styles
  groupsScrollView: {
    flex: 1,
  },
  groupsScrollContent: {
    paddingBottom: 20,
  },
  createGroupButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  createGroupIconContainer: {
    marginRight: 12,
  },
  createGroupText: {
    fontSize: 16,
    color: "#00a5ff",
    fontWeight: "500",
  },
  createGroupSection: {
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  sectionTitle: {
    fontSize: 14,
    color: "#666",
    fontWeight: "500",
    marginBottom: 16,
  },
  createGroupOptions: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 4,
  },
  createGroupOption: {
    alignItems: "center",
    flex: 1,
  },
  optionIcon: {
    width: 64,
    height: 64,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
  },
  offlineGroupIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: "#9B59B6",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
    borderWidth: 2,
    borderColor: "#FFFFFF",
  },
  offlineGroupIconInner: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#FFFFFF",
  },
  offlineGroupIconCircle: {
    position: "absolute",
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: "#FFFFFF",
    top: 8,
    right: 8,
  },
  optionText: {
    fontSize: 12,
    color: "#333",
    fontWeight: "500",
  },
  groupsSection: {
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  sectionSubtitle: {
    fontSize: 14,
    color: "#999",
    fontWeight: "400",
  },
  emptyGroupsContainer: {
    paddingVertical: 40,
    alignItems: "center",
  },
  emptyGroupsText: {
    fontSize: 14,
    color: "#999",
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  emptyText: {
    fontSize: 16,
    color: "#999",
  },
  // Search result styles
  searchResultContainer: {
    backgroundColor: "#fff",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  searchResultItem: {
    flexDirection: "row",
    alignItems: "center",
  },
  searchResultContent: {
    flex: 1,
    marginLeft: 12,
  },
  searchResultPhone: {
    fontSize: 14,
    color: "#999",
    marginTop: 4,
  },
  addFriendButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: "#00a5ff",
  },
  addFriendButtonText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
  },
  loadingIndicator: {
    marginRight: 8,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 40,
  },
  loadingText: {
    marginTop: 12,
    fontSize: 14,
    color: "#999",
  },
  avatarText: {
    fontSize: 18,
    fontWeight: "600",
    color: "#333",
  },
  // OA (Official Accounts) styles
  findMoreOAButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  wifiIconContainer: {
    marginRight: 12,
  },
  findMoreOAText: {
    fontSize: 16,
    color: "#333",
    fontWeight: "500",
  },
  oaSection: {
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  oaList: {
    marginTop: 8,
  },
  oaItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  oaIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  oaIconText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "700",
  },
  oaContent: {
    flex: 1,
  },
  oaName: {
    fontSize: 16,
    color: "#333",
    fontWeight: "500",
  },
  oaSubtext: {
    fontSize: 12,
    color: "#FF9800",
    fontWeight: "600",
    marginTop: 2,
  },
  zalopayText: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "700",
  },
  zingMP3Icon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    marginRight: 12,
    flexDirection: "row",
    flexWrap: "wrap",
    overflow: "hidden",
  },
  zingSegment: {
    width: "50%",
    height: "50%",
  },
});

import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TextInput,
  TouchableOpacity,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function DiscoverScreen() {
  const insets = useSafeAreaInsets();
  const [searchQuery, setSearchQuery] = useState("");

  const utilities = [
    { id: "shop", name: "Shop", icon: "bag-outline", color: "#007AFF" },
    { id: "home-car", name: "Home & Car", icon: "home-outline", color: "#34C759" },
    { id: "sticker", name: "Sticker", icon: "happy-outline", color: "#AF52DE" },
    { id: "egovernment", name: "eGovernment", icon: "business-outline", color: "#AF52DE" },
    { id: "zalopay", name: "Ví ZaloPay", icon: "wallet-outline", color: "#34C759" },
    { id: "topup", name: "Nạp tiền ĐT", icon: "phone-portrait-outline", color: "#007AFF" },
    { id: "bill", name: "Trà Hóa Đơn", icon: "receipt-outline", color: "#FF9500" },
    { id: "fiza", name: "Fiza", icon: "grid-outline", color: "#007AFF" },
    { id: "savings", name: "Tích lũy", icon: "leaf-outline", color: "#34C759" },
    { id: "miniapps", name: "Mini Apps", icon: "apps-outline", color: "#007AFF" },
  ];

  const lotteryResults = [
    { location: "Đà Lạt", number: "440765" },
    { location: "Tiền Giang", number: "864379" },
    { location: "Kiên Giang", number: "556519" },
  ];

  const foodCategories = [
    { id: "nearby", name: "Gần bạn", icon: "location-outline", color: "#007AFF" },
    { id: "food", name: "Thực phẩm", icon: "basket-outline", color: "#34C759" },
    { id: "snacks", name: "Đồ ăn vặt", icon: "leaf-outline", color: "#34C759" },
    { id: "specialties", name: "Đặc sản", icon: "ribbon-outline", color: "#FF9500" },
  ];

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
            <TouchableOpacity style={styles.gridButton}>
              <Ionicons name="grid-outline" size={22} color="#333" />
            </TouchableOpacity>
          </View>
        </View>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Tiện ích cho bạn */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Tiện ích cho bạn</Text>
          <View style={styles.utilitiesGrid}>
            {utilities.map((utility) => (
              <TouchableOpacity key={utility.id} style={styles.utilityItem} activeOpacity={0.7}>
                <View style={[styles.utilityIcon, { backgroundColor: utility.color + "20" }]}>
                  <Ionicons name={utility.icon as any} size={28} color={utility.color} />
                </View>
                <Text style={styles.utilityText}>{utility.name}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Dò vé số Miền Nam */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <View style={styles.sectionTitleContainer}>
              <View style={styles.orangeDot} />
              <Text style={styles.sectionTitle}>Dò vé số Miền Nam</Text>
            </View>
          </View>
          <View style={styles.lotteryCard}>
            <TouchableOpacity style={styles.lotteryHeader}>
              <Ionicons name="flame" size={20} color="#FF9500" />
              <Text style={styles.lotteryHeaderText}>Xem chi tiết kết quả hôm nay &gt;</Text>
            </TouchableOpacity>
            <View style={styles.lotteryResults}>
              {lotteryResults.map((result, index) => (
                <View key={index} style={styles.lotteryResultItem}>
                  <Text style={styles.lotteryLocation}>{result.location}</Text>
                  <Text style={styles.lotteryNumber}>{result.number}</Text>
                </View>
              ))}
            </View>
            <View style={styles.lotteryFooter}>
              <Text style={styles.lotteryFooterText}>Dò kết quả xổ số hằng ngày</Text>
              <TouchableOpacity style={styles.lotteryButton}>
                <Text style={styles.lotteryButtonText}>Dò ngay &gt;</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Món ngon gần bạn */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Món ngon gần bạn trên Zalo Connect</Text>
          <View style={styles.foodSearchBar}>
            <Ionicons name="search" size={18} color="#999" style={styles.foodSearchIcon} />
            <TextInput
              style={styles.foodSearchInput}
              placeholder="Mật ong"
              placeholderTextColor="#999"
            />
          </View>
          <View style={styles.foodCategories}>
            {foodCategories.map((category) => (
              <TouchableOpacity key={category.id} style={styles.foodCategoryItem} activeOpacity={0.7}>
                <View style={[styles.foodCategoryIcon, { backgroundColor: category.color + "20" }]}>
                  <Ionicons name={category.icon as any} size={24} color={category.color} />
                </View>
                <Text style={styles.foodCategoryText}>{category.name}</Text>
              </TouchableOpacity>
            ))}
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
  gridButton: {
    marginLeft: 8,
    padding: 4,
  },
  scrollView: {
    flex: 1,
  },
  section: {
    paddingHorizontal: 16,
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  sectionTitleContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  orangeDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#FF9500",
    marginRight: 8,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#333",
    marginBottom: 16,
  },
  utilitiesGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  utilityItem: {
    width: "18%",
    alignItems: "center",
    marginBottom: 20,
  },
  utilityIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
  },
  utilityText: {
    fontSize: 12,
    color: "#333",
    textAlign: "center",
  },
  lotteryCard: {
    backgroundColor: "#FFF8E1",
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: "#FFE082",
  },
  lotteryHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },
  lotteryHeaderText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#333",
    marginLeft: 8,
  },
  lotteryResults: {
    marginBottom: 16,
  },
  lotteryResultItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#FFE082",
  },
  lotteryLocation: {
    fontSize: 14,
    color: "#333",
    fontWeight: "500",
  },
  lotteryNumber: {
    fontSize: 16,
    fontWeight: "700",
    color: "#ef2336",
  },
  lotteryFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  lotteryFooterText: {
    fontSize: 14,
    color: "#666",
  },
  lotteryButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  lotteryButtonText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#007AFF",
  },
  foodSearchBar: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
    borderRadius: 20,
    paddingHorizontal: 12,
    height: 40,
    marginBottom: 16,
  },
  foodSearchIcon: {
    marginRight: 8,
  },
  foodSearchInput: {
    flex: 1,
    fontSize: 14,
    color: "#333",
  },
  foodCategories: {
    flexDirection: "row",
    justifyContent: "space-around",
    backgroundColor: "#F3E5F5",
    borderRadius: 12,
    padding: 16,
  },
  foodCategoryItem: {
    alignItems: "center",
  },
  foodCategoryIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
  },
  foodCategoryText: {
    fontSize: 12,
    color: "#333",
    textAlign: "center",
  },
});

import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import { useAuth } from "@/contexts/AuthContext";
import { useSegments } from "expo-router";
import { View, Text, StyleSheet } from "react-native";

export default function TabsLayout() {
    const { isAuthenticated } = useAuth();
    const segments = useSegments();
    const currentRoute = segments[segments.length - 1];
    const isRegisterScreen = currentRoute === "register";
    const isHomeScreen = currentRoute === "home";
    // Ẩn tab bar khi ở trang register hoặc trang home (đăng nhập) và chưa đăng nhập
    const hideTabBar = (!isAuthenticated && (isRegisterScreen || isHomeScreen));

    const defaultTabBarStyle = {
        backgroundColor: "#F5F5DC", // Beige/off-white background
        borderTopWidth: 2,
        borderTopColor: "#9B59B6", // Purple top border
        borderBottomWidth: 2,
        borderBottomColor: "#9B59B6", // Purple bottom border
        height: 60,
        paddingBottom: 8,
        paddingTop: 8,
    };

    return (
        <Tabs
            initialRouteName="messages"
            screenOptions={{
                tabBarActiveTintColor: "#00a5ff", // Blue for active tab
                tabBarInactiveTintColor: "#666666", // Dark gray for inactive tabs
                headerShown: false,
                tabBarStyle: hideTabBar ? { ...defaultTabBarStyle, height: 0, display: "none" } : defaultTabBarStyle,
                tabBarLabelStyle: {
                    fontSize: 12,
                    fontWeight: "500",
                    color: "#333333", // Dark gray text
                },
            }}
        >
            <Tabs.Screen
                name="messages"
                options={{
                    title: "Tin nhắn",
                    tabBarIcon: ({ color, size }) => (
                        <Ionicons name="chatbubbles-outline" size={size} color={color} />
                    ),
                }}
            />
            <Tabs.Screen
                name="contacts"
                options={{
                    title: "Danh bạ",
                    tabBarIcon: ({ color, size }) => (
                        <View style={styles.contactsIconContainer}>
                            <View style={styles.cardBackground}>
                                <Ionicons name="person-outline" size={size - 4} color={color} />
                            </View>
                        </View>
                    ),
                }}
            />
            <Tabs.Screen
                name="discover"
                options={{
                    title: "Khám phá",
                    tabBarIcon: ({ color, size }) => (
                        <Ionicons name="grid-outline" size={size} color={color} />
                    ),
                }}
            />
            <Tabs.Screen
                name="journal"
                options={{
                    title: "Nhật ký",
                    tabBarIcon: ({ color, size }) => (
                        <Ionicons name="time-outline" size={size} color={color} />
                    ),
                }}
            />
            <Tabs.Screen
                name="profile"
                options={{
                    title: "Cá nhân",
                    tabBarIcon: ({ color, size }) => (
                        <Ionicons name="person-outline" size={size} color={color} />
                    ),
                }}
            />
            {/* Hidden tabs */}
            <Tabs.Screen
                name="home"
                options={{
                    href: null,
                }}
            />
            <Tabs.Screen
                name="settings"
                options={{
                    href: null,
                }}
            />
            <Tabs.Screen
                name="register"
                options={{
                    tabBarButton: () => null,
                }}
            />
        </Tabs>
    );
}

const styles = StyleSheet.create({
    contactsIconContainer: {
        position: "relative",
        width: 24,
        height: 24,
    },
    cardBackground: {
        width: 20,
        height: 16,
        borderRadius: 2,
        borderWidth: 1.5,
        borderColor: "currentColor",
        alignItems: "center",
        justifyContent: "center",
        marginTop: 2,
    },
});

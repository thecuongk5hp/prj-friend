import { AuthProvider, useAuth } from "@/contexts/AuthContext";
import { RegistrationProvider } from "@/contexts/RegistrationContext";
import { Stack, useRouter, useSegments } from "expo-router";
import { useEffect } from "react";

function RootLayoutNav() {
    const { isAuthenticated, isLoading } = useAuth();
    const segments = useSegments();
    const router = useRouter();

    useEffect(() => {
        if (isLoading) return;

        const inTabsGroup = segments[0] === "(tabs)";
        const currentPath = segments.join("/");
        const isRegistrationFlow = currentPath.includes("register") || currentPath.includes("enter-name") || currentPath.includes("enter-birthday") || currentPath.includes("enter-gender") || currentPath.includes("enter-email") || currentPath.includes("enter-password");

        if (!isAuthenticated && !inTabsGroup && !isRegistrationFlow) {
            // Chưa đăng nhập -> điều hướng đến trang chủ (trang đăng nhập)
            router.replace("/(tabs)/home");
        } else if (isAuthenticated && !inTabsGroup && !isRegistrationFlow) {
            // Đã đăng nhập và không ở trong tabs -> điều hướng đến trang tin nhắn
            router.replace("/(tabs)/messages");
        }
    }, [isAuthenticated, isLoading, segments]);

    return (
        <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
            <Stack.Screen name="enter-name" options={{ headerShown: false }} />
            <Stack.Screen name="enter-birthday" options={{ headerShown: false }} />
            <Stack.Screen name="enter-gender" options={{ headerShown: false }} />
            <Stack.Screen name="enter-email" options={{ headerShown: false }} />
            <Stack.Screen name="enter-password" options={{ headerShown: false }} />
        </Stack>
    );
}

export default function RootLayout() {
    return (
        <AuthProvider>
            <RegistrationProvider>
                <RootLayoutNav />
            </RegistrationProvider>
        </AuthProvider>
    );
}


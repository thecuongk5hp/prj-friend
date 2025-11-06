import { Platform } from "react-native";

// ============================================
// CẤU HÌNH API URL CHO THIẾT BỊ THẬT
// ============================================
// Nếu chạy trên THIẾT BỊ THẬT, cần thay đổi IP_ADDRESS
// bằng IP thật của máy tính bạn (không phải localhost)
// 
// Cách lấy IP:
// - Windows: Chạy "ipconfig" tìm "IPv4 Address"
// - Mac/Linux: Chạy "ifconfig" hoặc "ip addr"
// - Hoặc chạy script: get_ip_address.bat
//
// Ví dụ: Nếu IP là 192.168.1.100, thay như sau:
// const IP_ADDRESS = "192.168.1.100";
// ============================================

// THAY ĐỔI IP Ở ĐÂY - Lấy IP từ máy tính của bạn
const IP_ADDRESS = "192.168.1.250"; // ⚠️ Đã cập nhật IP của máy tính bạn

const API_BASE_URL = __DEV__ 
  ? Platform.OS === 'android' 
    ? `http://${IP_ADDRESS}:8080/api`  // Android device - dùng IP thật
    : Platform.OS === 'ios'
    ? `http://${IP_ADDRESS}:8080/api`  // iOS device - dùng IP thật
    : "http://localhost:8080/api"  // Web/Desktop
  : "http://localhost:8080/api";  // Production

export interface ApiResponse<T> {
  data?: T;
  error?: string;
}

async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<ApiResponse<T>> {
  const url = `${API_BASE_URL}${endpoint}`;

  try {
    const response = await fetch(url, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...options.headers,
      },
    });

    let data;
    try {
      const responseText = await response.text();
      data = JSON.parse(responseText);
    } catch (jsonError) {
      return {
        error: `Lỗi server: ${response.status} ${response.statusText}`,
      };
    }

    if (!response.ok) {
      const errorMessage = data.error || data.message || `Lỗi: ${response.status}`;
      return {
        error: errorMessage,
      };
    }

    return { data };
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : "Không thể kết nối đến server";
    
    let userFriendlyError = "Không thể kết nối đến server. ";
    if (errorMessage.includes("Network request failed") || errorMessage.includes("fetch")) {
      userFriendlyError += "Vui lòng kiểm tra:\n";
      userFriendlyError += "1. Backend có đang chạy không?\n";
      userFriendlyError += `2. IP có đúng không? (Hiện tại: ${IP_ADDRESS})\n`;
      userFriendlyError += "3. Thiết bị và máy tính có cùng WiFi không?\n";
      userFriendlyError += "4. Firewall có chặn không?";
    } else {
      userFriendlyError += errorMessage;
    }
    
    return {
      error: userFriendlyError,
    };
  }
}

export const api = {
  get: <T>(endpoint: string) => apiRequest<T>(endpoint, { method: "GET" }),
  post: <T>(endpoint: string, body: any) =>
    apiRequest<T>(endpoint, {
      method: "POST",
      body: JSON.stringify(body),
    }),
  put: <T>(endpoint: string, body: any) =>
    apiRequest<T>(endpoint, {
      method: "PUT",
      body: JSON.stringify(body),
    }),
  delete: <T>(endpoint: string) =>
    apiRequest<T>(endpoint, { method: "DELETE" }),
};
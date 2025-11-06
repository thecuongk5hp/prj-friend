import { api } from "./api";

export interface User {
  id: number;
  username: string;
  phone: string;
  fullname: string;
  avatar?: string;
  email?: string;
}

export interface RegisterRequest {
  phone: string;
  password: string;
  fullname: string;
  email?: string;
  avatar?: string;
}

export interface LoginRequest {
  phoneOrEmail: string;
  password: string;
}

export const authService = {
  async register(data: RegisterRequest): Promise<{ user?: User; error?: string }> {
    const response = await api.post<User>("/auth/register", data);
    
    if (response.error) {
      return { error: response.error };
    }

    if (response.data) {
      return { user: response.data };
    }

    return { error: "Đăng ký thất bại" };
  },

  async login(data: LoginRequest): Promise<{ user?: User; error?: string }> {
    const response = await api.post<User>("/auth/login", data);
    
    if (response.error) {
      return { error: response.error };
    }

    if (response.data) {
      return { user: response.data };
    }

    return { error: "Đăng nhập thất bại" };
  },

  async updatePhone(userId: number, phone: string): Promise<{ user?: User; error?: string }> {
    const response = await api.put<User>("/auth/update-phone", {
      userId,
      phone,
    });
    
    if (response.error) {
      return { error: response.error };
    }

    if (response.data) {
      return { user: response.data };
    }

    return { error: "Cập nhật số điện thoại thất bại" };
  },

  async updateAvatar(userId: number, avatar: string): Promise<{ user?: User; error?: string }> {
    const response = await api.put<User>("/auth/update-avatar", {
      userId,
      avatar,
    });
    
    if (response.error) {
      return { error: response.error };
    }

    if (response.data) {
      return { user: response.data };
    }

    return { error: "Cập nhật avatar thất bại" };
  },
};


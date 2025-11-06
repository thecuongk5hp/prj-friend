import { api, ApiResponse } from "./api";

export interface FriendUser {
  id: number;
  username: string;
  phone: string;
  fullname: string;
  avatar?: string;
  email?: string;
  online?: boolean;
  friendshipDate?: string;
}

export interface FriendRequest {
  id: number;
  status: string;
  createdAt: string;
  user: FriendUser;
}

class FriendService {
  // 1. Tìm kiếm bạn bè theo số điện thoại
  async searchByPhone(phone: string): Promise<ApiResponse<FriendUser>> {
    return api.get<FriendUser>(`/friends/search?phone=${encodeURIComponent(phone)}`);
  }

  // 2. Gửi lời mời kết bạn
  async sendFriendRequest(fromUserId: number, toUserId: number): Promise<ApiResponse<any>> {
    return api.post<any>("/friends/request", {
      fromUserId,
      toUserId,
    });
  }

  // 3. Duyệt lời mời kết bạn
  async acceptFriendRequest(requestId: number, userId: number): Promise<ApiResponse<any>> {
    return api.post<any>("/friends/request/accept", {
      requestId,
      userId,
    });
  }

  // 4. Hủy lời mời kết bạn
  async cancelFriendRequest(requestId: number, userId: number): Promise<ApiResponse<any>> {
    return api.delete<any>(`/friends/request/${requestId}?userId=${userId}`);
  }

  // 5. Hủy kết bạn
  async unfriend(userId: number, friendId: number): Promise<ApiResponse<any>> {
    return api.post<any>("/friends/unfriend", {
      userId,
      friendId,
    });
  }

  // 6. Lấy danh sách lời mời kết bạn
  async getFriendRequests(
    userId: number,
    type: "received" | "sent" = "received"
  ): Promise<ApiResponse<FriendRequest[]>> {
    return api.get<FriendRequest[]>(
      `/friends/requests?userId=${userId}&type=${type === "sent" ? "sent" : ""}`
    );
  }

  // 7. Lấy danh sách bạn bè
  async getFriendList(userId: number): Promise<ApiResponse<FriendUser[]>> {
    return api.get<FriendUser[]>(`/friends/list?userId=${userId}`);
  }

  // 8. Chặn bạn bè
  async blockFriend(userId: number, blockedUserId: number): Promise<ApiResponse<any>> {
    return api.post<any>("/friends/block", {
      userId,
      blockedUserId,
    });
  }
}

export const friendService = new FriendService();


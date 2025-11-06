import { api } from "./api";

export interface Conversation {
  id: string;
  userId: number;
  name: string;
  lastMessage: string;
  time: string;
  avatar?: string;
  hasUnread?: boolean;
  unreadCount?: number;
  isMuted?: boolean;
}

export const messageService = {
  async getConversations(userId: number): Promise<{ data?: Conversation[]; error?: string }> {
    const response = await api.get<Conversation[]>(`/messages/conversations/${userId}`);
    
    if (response.error) {
      return { error: response.error };
    }

    if (response.data) {
      return { data: response.data };
    }

    return { error: "Không thể lấy danh sách cuộc trò chuyện" };
  },

  async deleteConversation(userId: number, partnerId: number): Promise<{ error?: string }> {
    const response = await api.delete<{ message: string; deletedCount: number }>(
      `/messages/conversations/${userId}/${partnerId}`
    );
    
    if (response.error) {
      return { error: response.error };
    }

    return {};
  },
};


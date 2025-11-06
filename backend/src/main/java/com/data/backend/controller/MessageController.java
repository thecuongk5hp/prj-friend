package com.data.backend.controller;

import com.data.backend.entity.Message;
import com.data.backend.entity.User;
import com.data.backend.repository.MessageRepository;
import com.data.backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.*;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/messages")
@CrossOrigin(origins = "*")
public class MessageController {

    @Autowired
    private MessageRepository messageRepository;

    @Autowired
    private UserRepository userRepository;

    @GetMapping("/conversations/{userId}")
    public ResponseEntity<?> getConversations(@PathVariable Long userId) {
        try {
            Optional<User> userOpt = userRepository.findById(userId);
            if (!userOpt.isPresent()) {
                return ResponseEntity.status(HttpStatus.NOT_FOUND)
                        .body(createErrorResponse("Người dùng không tồn tại"));
            }

            User currentUser = userOpt.get();
            
            // Get all messages for this user
            List<Message> allMessages = messageRepository.findUserMessages(userId);
            
            // Build conversation map: partnerId -> last message
            Map<Long, Message> conversationMap = new HashMap<>();
            Map<Long, User> partnerMap = new HashMap<>();
            
            for (Message message : allMessages) {
                User partner = message.getSender().getId().equals(userId) 
                    ? message.getReceiver() 
                    : message.getSender();
                
                Long partnerId = partner.getId();
                
                // Store partner info
                partnerMap.put(partnerId, partner);
                
                // Keep only the most recent message per partner
                if (!conversationMap.containsKey(partnerId) || 
                    message.getCreatedAt().isAfter(conversationMap.get(partnerId).getCreatedAt())) {
                    conversationMap.put(partnerId, message);
                }
            }
            
            // Build conversation list
            List<Map<String, Object>> conversations = new ArrayList<>();
            
            for (Map.Entry<Long, Message> entry : conversationMap.entrySet()) {
                Long partnerId = entry.getKey();
                Message lastMessage = entry.getValue();
                User partner = partnerMap.get(partnerId);
                
                // Count unread messages
                Long unreadCount = messageRepository.countUnreadMessages(userId, partnerId);
                
                // Format last message content
                String lastMessageContent = formatMessageContent(lastMessage, currentUser);
                
                // Format time
                String time = formatTime(lastMessage.getCreatedAt());
                
                Map<String, Object> conversation = new HashMap<>();
                conversation.put("id", partnerId.toString());
                conversation.put("userId", partnerId);
                conversation.put("name", partner.getFullname());
                conversation.put("lastMessage", lastMessageContent);
                conversation.put("time", time);
                conversation.put("timestamp", lastMessage.getCreatedAt().toString()); // For sorting
                conversation.put("avatar", partner.getAvatar());
                conversation.put("hasUnread", unreadCount > 0);
                conversation.put("unreadCount", unreadCount);
                conversation.put("isMuted", false); // TODO: Implement mute feature
                
                conversations.add(conversation);
            }
            
            // Sort by last message time (most recent first)
            conversations.sort((a, b) -> {
                LocalDateTime timeA = LocalDateTime.parse((String) a.get("timestamp"));
                LocalDateTime timeB = LocalDateTime.parse((String) b.get("timestamp"));
                return timeB.compareTo(timeA);
            });
            
            return ResponseEntity.ok(conversations);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(createErrorResponse("Lỗi khi lấy danh sách cuộc trò chuyện: " + e.getMessage()));
        }
    }

    private String formatMessageContent(Message message, User currentUser) {
        if (message.getType() == Message.MessageType.IMAGE) {
            return message.getSender().getId().equals(currentUser.getId()) 
                ? "Bạn: [Hình ảnh]" 
                : message.getSender().getFullname() + ": [Hình ảnh]";
        } else if (message.getType() == Message.MessageType.VIDEO) {
            return message.getSender().getId().equals(currentUser.getId()) 
                ? "Bạn: [Video]" 
                : message.getSender().getFullname() + ": [Video]";
        } else if (message.getType() == Message.MessageType.FRIEND_REQUEST) {
            // Nếu là người nhận (currentUser), hiển thị "đã gửi lời mời kết bạn"
            // Nếu là người gửi (currentUser), hiển thị "Bạn đã gửi lời mời kết bạn"
            return message.getReceiver().getId().equals(currentUser.getId())
                ? message.getSender().getFullname() + " đã gửi lời mời kết bạn"
                : "Bạn đã gửi lời mời kết bạn";
        } else {
            return message.getSender().getId().equals(currentUser.getId()) 
                ? "Bạn: " + message.getContent() 
                : message.getSender().getFullname() + ": " + message.getContent();
        }
    }

    private String formatTime(LocalDateTime dateTime) {
        LocalDateTime now = LocalDateTime.now();
        long minutesAgo = java.time.Duration.between(dateTime, now).toMinutes();
        
        if (minutesAgo < 1) {
            return "Vừa xong";
        } else if (minutesAgo < 60) {
            return minutesAgo + " phút";
        } else if (minutesAgo < 1440) {
            return (minutesAgo / 60) + " giờ";
        } else {
            return (minutesAgo / 1440) + " ngày";
        }
    }

    private LocalDateTime parseTime(String timeStr) {
        // For sorting purposes, we'll use a simple approach
        // In production, you might want to store the actual timestamp
        try {
            if (timeStr.contains("phút")) {
                int minutes = Integer.parseInt(timeStr.replace(" phút", ""));
                return LocalDateTime.now().minusMinutes(minutes);
            } else if (timeStr.contains("giờ")) {
                int hours = Integer.parseInt(timeStr.replace(" giờ", ""));
                return LocalDateTime.now().minusHours(hours);
            } else if (timeStr.contains("ngày")) {
                int days = Integer.parseInt(timeStr.replace(" ngày", ""));
                return LocalDateTime.now().minusDays(days);
            }
        } catch (Exception e) {
            // Ignore
        }
        return LocalDateTime.now();
    }

    @DeleteMapping("/conversations/{userId}/{partnerId}")
    public ResponseEntity<?> deleteConversation(
            @PathVariable Long userId,
            @PathVariable Long partnerId) {
        try {
            Optional<User> userOpt = userRepository.findById(userId);
            if (!userOpt.isPresent()) {
                return ResponseEntity.status(HttpStatus.NOT_FOUND)
                        .body(createErrorResponse("Người dùng không tồn tại"));
            }

            Optional<User> partnerOpt = userRepository.findById(partnerId);
            if (!partnerOpt.isPresent()) {
                return ResponseEntity.status(HttpStatus.NOT_FOUND)
                        .body(createErrorResponse("Người dùng đối tác không tồn tại"));
            }

            // Get all messages between the two users
            List<Message> messages = messageRepository.findMessagesBetweenUsers(userId, partnerId);
            
            // Delete all messages
            messageRepository.deleteAll(messages);

            Map<String, Object> response = new HashMap<>();
            response.put("message", "Đã xóa cuộc trò chuyện thành công");
            response.put("deletedCount", messages.size());

            return ResponseEntity.ok(response);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(createErrorResponse("Lỗi khi xóa cuộc trò chuyện: " + e.getMessage()));
        }
    }

    private Map<String, String> createErrorResponse(String message) {
        Map<String, String> error = new HashMap<>();
        error.put("error", message);
        return error;
    }
}


package com.data.backend.controller;

import com.data.backend.entity.*;
import com.data.backend.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/friends")
@CrossOrigin(origins = "*")
public class FriendController {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private FriendRequestRepository friendRequestRepository;

    @Autowired
    private FriendRelationshipRepository friendRelationshipRepository;

    @Autowired
    private BlockedUserRepository blockedUserRepository;

    @Autowired
    private MessageRepository messageRepository;

    // 1. API tìm kiếm bạn bè theo số điện thoại
    @GetMapping("/search")
    public ResponseEntity<?> searchUsersByPhone(@RequestParam String phone) {
        try {
            Optional<User> userOpt = userRepository.findByPhone(phone);
            if (!userOpt.isPresent()) {
                return ResponseEntity.status(HttpStatus.NOT_FOUND)
                        .body(createErrorResponse("Không tìm thấy người dùng với số điện thoại này"));
            }

            User user = userOpt.get();
            Map<String, Object> response = new HashMap<>();
            response.put("id", user.getId());
            response.put("username", user.getUsername());
            response.put("phone", user.getPhone());
            response.put("fullname", user.getFullname());
            response.put("avatar", user.getAvatar());
            response.put("email", user.getEmail() != null ? user.getEmail() : "");

            return ResponseEntity.ok(response);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(createErrorResponse("Lỗi khi tìm kiếm: " + e.getMessage()));
        }
    }

    // 2. API gửi lời mời kết bạn
    @PostMapping("/request")
    public ResponseEntity<?> sendFriendRequest(@RequestBody Map<String, Long> request) {
        try {
            Long fromUserId = request.get("fromUserId");
            Long toUserId = request.get("toUserId");

            if (fromUserId == null || toUserId == null) {
                return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                        .body(createErrorResponse("Thiếu thông tin người dùng"));
            }

            if (fromUserId.equals(toUserId)) {
                return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                        .body(createErrorResponse("Không thể gửi lời mời kết bạn cho chính mình"));
            }

            Optional<User> fromUserOpt = userRepository.findById(fromUserId);
            Optional<User> toUserOpt = userRepository.findById(toUserId);

            if (!fromUserOpt.isPresent() || !toUserOpt.isPresent()) {
                return ResponseEntity.status(HttpStatus.NOT_FOUND)
                        .body(createErrorResponse("Không tìm thấy người dùng"));
            }

            User fromUser = fromUserOpt.get();
            User toUser = toUserOpt.get();

            // Kiểm tra đã là bạn bè chưa
            if (friendRelationshipRepository.existsByUserAndFriend(fromUser, toUser) ||
                friendRelationshipRepository.existsByUserAndFriend(toUser, fromUser)) {
                return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                        .body(createErrorResponse("Đã là bạn bè"));
            }

            // Kiểm tra đã có lời mời chưa
            if (friendRequestRepository.existsByFromUserAndToUser(fromUser, toUser)) {
                Optional<FriendRequest> existingRequest = friendRequestRepository.findByFromUserAndToUser(fromUser, toUser);
                if (existingRequest.isPresent()) {
                    FriendRequest req = existingRequest.get();
                    if (req.getStatus() == FriendRequest.FriendRequestStatus.PENDING) {
                        return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                                .body(createErrorResponse("Đã gửi lời mời kết bạn"));
                    }
                }
            }

            // Kiểm tra có bị chặn không
            if (blockedUserRepository.existsByUserAndBlockedUser(fromUser, toUser) ||
                blockedUserRepository.existsByUserAndBlockedUser(toUser, fromUser)) {
                return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                        .body(createErrorResponse("Không thể gửi lời mời kết bạn"));
            }

            FriendRequest friendRequest = FriendRequest.builder()
                    .fromUser(fromUser)
                    .toUser(toUser)
                    .status(FriendRequest.FriendRequestStatus.PENDING)
                    .build();

            FriendRequest savedRequest = friendRequestRepository.save(friendRequest);

            // Tạo message tự động để người nhận thấy trong phần tin nhắn
            Message friendRequestMessage = Message.builder()
                    .sender(fromUser)
                    .receiver(toUser)
                    .content("đã gửi lời mời kết bạn")
                    .type(Message.MessageType.FRIEND_REQUEST)
                    .isRead(false)
                    .build();
            messageRepository.save(friendRequestMessage);

            Map<String, Object> response = new HashMap<>();
            response.put("id", savedRequest.getId());
            response.put("fromUserId", savedRequest.getFromUser().getId());
            response.put("toUserId", savedRequest.getToUser().getId());
            response.put("status", savedRequest.getStatus().toString());
            response.put("createdAt", savedRequest.getCreatedAt());

            return ResponseEntity.ok(response);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(createErrorResponse("Lỗi khi gửi lời mời: " + e.getMessage()));
        }
    }

    // 3. API duyệt lời mời kết bạn
    @PostMapping("/request/accept")
    public ResponseEntity<?> acceptFriendRequest(@RequestBody Map<String, Long> request) {
        try {
            Long requestId = request.get("requestId");
            Long userId = request.get("userId");

            if (requestId == null || userId == null) {
                return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                        .body(createErrorResponse("Thiếu thông tin"));
            }

            Optional<FriendRequest> requestOpt = friendRequestRepository.findById(requestId);
            if (!requestOpt.isPresent()) {
                return ResponseEntity.status(HttpStatus.NOT_FOUND)
                        .body(createErrorResponse("Không tìm thấy lời mời kết bạn"));
            }

            FriendRequest friendRequest = requestOpt.get();

            // Kiểm tra người dùng có quyền duyệt không
            if (!friendRequest.getToUser().getId().equals(userId)) {
                return ResponseEntity.status(HttpStatus.FORBIDDEN)
                        .body(createErrorResponse("Không có quyền duyệt lời mời này"));
            }

            if (friendRequest.getStatus() != FriendRequest.FriendRequestStatus.PENDING) {
                return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                        .body(createErrorResponse("Lời mời đã được xử lý"));
            }

            // Cập nhật status
            friendRequest.setStatus(FriendRequest.FriendRequestStatus.ACCEPTED);
            friendRequestRepository.save(friendRequest);

            // Tạo relationship hai chiều
            FriendRelationship relationship1 = FriendRelationship.builder()
                    .user(friendRequest.getFromUser())
                    .friend(friendRequest.getToUser())
                    .build();

            FriendRelationship relationship2 = FriendRelationship.builder()
                    .user(friendRequest.getToUser())
                    .friend(friendRequest.getFromUser())
                    .build();

            friendRelationshipRepository.save(relationship1);
            friendRelationshipRepository.save(relationship2);

            Map<String, Object> response = new HashMap<>();
            response.put("message", "Đã chấp nhận lời mời kết bạn");
            response.put("requestId", friendRequest.getId());

            return ResponseEntity.ok(response);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(createErrorResponse("Lỗi khi duyệt lời mời: " + e.getMessage()));
        }
    }

    // 4. API hủy kết bạn / hủy lời mời
    @DeleteMapping("/request/{requestId}")
    public ResponseEntity<?> cancelFriendRequest(@PathVariable Long requestId, @RequestParam Long userId) {
        try {
            Optional<FriendRequest> requestOpt = friendRequestRepository.findById(requestId);
            if (!requestOpt.isPresent()) {
                return ResponseEntity.status(HttpStatus.NOT_FOUND)
                        .body(createErrorResponse("Không tìm thấy lời mời kết bạn"));
            }

            FriendRequest friendRequest = requestOpt.get();

            // Kiểm tra quyền
            if (!friendRequest.getFromUser().getId().equals(userId) &&
                !friendRequest.getToUser().getId().equals(userId)) {
                return ResponseEntity.status(HttpStatus.FORBIDDEN)
                        .body(createErrorResponse("Không có quyền hủy lời mời này"));
            }

            friendRequestRepository.delete(friendRequest);

            Map<String, Object> response = new HashMap<>();
            response.put("message", "Đã hủy lời mời kết bạn");

            return ResponseEntity.ok(response);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(createErrorResponse("Lỗi khi hủy lời mời: " + e.getMessage()));
        }
    }

    // 5. API hủy kết bạn (delete relationship)
    @PostMapping("/unfriend")
    public ResponseEntity<?> unfriend(@RequestBody Map<String, Long> request) {
        try {
            Long userId = request.get("userId");
            Long friendId = request.get("friendId");

            if (userId == null || friendId == null) {
                return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                        .body(createErrorResponse("Thiếu thông tin"));
            }

            Optional<User> userOpt = userRepository.findById(userId);
            Optional<User> friendOpt = userRepository.findById(friendId);

            if (!userOpt.isPresent() || !friendOpt.isPresent()) {
                return ResponseEntity.status(HttpStatus.NOT_FOUND)
                        .body(createErrorResponse("Không tìm thấy người dùng"));
            }

            User user = userOpt.get();
            User friend = friendOpt.get();

            // Xóa relationship hai chiều
            friendRelationshipRepository.deleteByUserAndFriend(user, friend);
            friendRelationshipRepository.deleteByUserAndFriend(friend, user);

            Map<String, Object> response = new HashMap<>();
            response.put("message", "Đã hủy kết bạn");

            return ResponseEntity.ok(response);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(createErrorResponse("Lỗi khi hủy kết bạn: " + e.getMessage()));
        }
    }

    // 6. API lấy danh sách lời mời kết bạn
    @GetMapping("/requests")
    public ResponseEntity<?> getFriendRequests(@RequestParam Long userId, @RequestParam(required = false) String type) {
        try {
            Optional<User> userOpt = userRepository.findById(userId);
            if (!userOpt.isPresent()) {
                return ResponseEntity.status(HttpStatus.NOT_FOUND)
                        .body(createErrorResponse("Không tìm thấy người dùng"));
            }

            User user = userOpt.get();
            List<FriendRequest> requests;

            if ("sent".equals(type)) {
                // Lời mời đã gửi
                requests = friendRequestRepository.findByFromUserAndStatus(user, FriendRequest.FriendRequestStatus.PENDING);
            } else {
                // Lời mời đã nhận (mặc định)
                requests = friendRequestRepository.findByToUserAndStatus(user, FriendRequest.FriendRequestStatus.PENDING);
            }

            List<Map<String, Object>> responseList = requests.stream().map(req -> {
                Map<String, Object> item = new HashMap<>();
                item.put("id", req.getId());
                item.put("status", req.getStatus().toString());
                item.put("createdAt", req.getCreatedAt());

                if ("sent".equals(type)) {
                    // Nếu là lời mời đã gửi, trả về thông tin người nhận
                    User targetUser = req.getToUser();
                    Map<String, Object> userInfo = new HashMap<>();
                    userInfo.put("id", targetUser.getId());
                    userInfo.put("username", targetUser.getUsername());
                    userInfo.put("phone", targetUser.getPhone());
                    userInfo.put("fullname", targetUser.getFullname());
                    userInfo.put("avatar", targetUser.getAvatar());
                    userInfo.put("email", targetUser.getEmail() != null ? targetUser.getEmail() : "");
                    item.put("user", userInfo);
                } else {
                    // Nếu là lời mời đã nhận, trả về thông tin người gửi
                    User senderUser = req.getFromUser();
                    Map<String, Object> userInfo = new HashMap<>();
                    userInfo.put("id", senderUser.getId());
                    userInfo.put("username", senderUser.getUsername());
                    userInfo.put("phone", senderUser.getPhone());
                    userInfo.put("fullname", senderUser.getFullname());
                    userInfo.put("avatar", senderUser.getAvatar());
                    userInfo.put("email", senderUser.getEmail() != null ? senderUser.getEmail() : "");
                    item.put("user", userInfo);
                }

                return item;
            }).collect(Collectors.toList());

            return ResponseEntity.ok(responseList);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(createErrorResponse("Lỗi khi lấy danh sách lời mời: " + e.getMessage()));
        }
    }

    // 7. API lấy danh sách bạn bè
    @GetMapping("/list")
    public ResponseEntity<?> getFriendList(@RequestParam Long userId) {
        try {
            Optional<User> userOpt = userRepository.findById(userId);
            if (!userOpt.isPresent()) {
                return ResponseEntity.status(HttpStatus.NOT_FOUND)
                        .body(createErrorResponse("Không tìm thấy người dùng"));
            }

            User user = userOpt.get();
            List<FriendRelationship> relationships = friendRelationshipRepository.findByUser(user);

            List<Map<String, Object>> friendList = relationships.stream().map(rel -> {
                User friend = rel.getFriend();
                Map<String, Object> friendInfo = new HashMap<>();
                friendInfo.put("id", friend.getId());
                friendInfo.put("username", friend.getUsername());
                friendInfo.put("phone", friend.getPhone());
                friendInfo.put("fullname", friend.getFullname());
                friendInfo.put("avatar", friend.getAvatar());
                friendInfo.put("email", friend.getEmail() != null ? friend.getEmail() : "");
                friendInfo.put("online", friend.getOnline());
                friendInfo.put("friendshipDate", rel.getCreatedAt());
                return friendInfo;
            }).collect(Collectors.toList());

            return ResponseEntity.ok(friendList);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(createErrorResponse("Lỗi khi lấy danh sách bạn bè: " + e.getMessage()));
        }
    }

    // 8. API chặn bạn bè
    @PostMapping("/block")
    public ResponseEntity<?> blockFriend(@RequestBody Map<String, Long> request) {
        try {
            Long userId = request.get("userId");
            Long blockedUserId = request.get("blockedUserId");

            if (userId == null || blockedUserId == null) {
                return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                        .body(createErrorResponse("Thiếu thông tin"));
            }

            if (userId.equals(blockedUserId)) {
                return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                        .body(createErrorResponse("Không thể chặn chính mình"));
            }

            Optional<User> userOpt = userRepository.findById(userId);
            Optional<User> blockedUserOpt = userRepository.findById(blockedUserId);

            if (!userOpt.isPresent() || !blockedUserOpt.isPresent()) {
                return ResponseEntity.status(HttpStatus.NOT_FOUND)
                        .body(createErrorResponse("Không tìm thấy người dùng"));
            }

            User user = userOpt.get();
            User blockedUser = blockedUserOpt.get();

            // Kiểm tra đã chặn chưa
            if (blockedUserRepository.existsByUserAndBlockedUser(user, blockedUser)) {
                return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                        .body(createErrorResponse("Đã chặn người dùng này"));
            }

            // Tạo blocked relationship
            BlockedUser blocked = BlockedUser.builder()
                    .user(user)
                    .blockedUser(blockedUser)
                    .build();

            blockedUserRepository.save(blocked);

            // Xóa friend relationship nếu có
            friendRelationshipRepository.findByUserAndFriend(user, blockedUser)
                    .ifPresent(friendRelationshipRepository::delete);
            friendRelationshipRepository.findByUserAndFriend(blockedUser, user)
                    .ifPresent(friendRelationshipRepository::delete);

            // Xóa friend requests nếu có
            friendRequestRepository.findByFromUserAndToUser(user, blockedUser)
                    .ifPresent(friendRequestRepository::delete);
            friendRequestRepository.findByFromUserAndToUser(blockedUser, user)
                    .ifPresent(friendRequestRepository::delete);

            Map<String, Object> response = new HashMap<>();
            response.put("message", "Đã chặn người dùng");

            return ResponseEntity.ok(response);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(createErrorResponse("Lỗi khi chặn người dùng: " + e.getMessage()));
        }
    }

    private Map<String, Object> createErrorResponse(String message) {
        Map<String, Object> response = new HashMap<>();
        response.put("error", message);
        return response;
    }
}


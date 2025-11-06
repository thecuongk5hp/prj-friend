package com.data.backend.controller;

import com.data.backend.entity.User;
import com.data.backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*")
public class AuthController {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody RegisterRequest request) {
        try {
            // Validate input
            if (request.getPhone() == null || request.getPhone().trim().isEmpty()) {
                return ResponseEntity.badRequest().body(createErrorResponse("Số điện thoại không được để trống"));
            }

            if (request.getPassword() == null || request.getPassword().length() < 6) {
                return ResponseEntity.badRequest().body(createErrorResponse("Mật khẩu phải có ít nhất 6 ký tự"));
            }

            if (request.getFullname() == null || request.getFullname().trim().isEmpty()) {
                return ResponseEntity.badRequest().body(createErrorResponse("Họ tên không được để trống"));
            }

            // Check if phone already exists
            if (userRepository.existsByPhone(request.getPhone())) {
                return ResponseEntity.badRequest().body(createErrorResponse("Số điện thoại đã được sử dụng"));
            }

            // Check if email already exists (if provided)
            if (request.getEmail() != null && !request.getEmail().trim().isEmpty()) {
                if (userRepository.existsByEmail(request.getEmail())) {
                    return ResponseEntity.badRequest().body(createErrorResponse("Email đã được sử dụng"));
                }
            }

            // Create new user
            String username = request.getEmail() != null && !request.getEmail().trim().isEmpty() 
                ? request.getEmail() 
                : request.getPhone();
            
            User user = User.builder()
                    .phone(request.getPhone())
                    .username(username)
                    .password(passwordEncoder.encode(request.getPassword()))
                    .fullname(request.getFullname())
                    .email(request.getEmail())
                    .avatar(request.getAvatar())
                    .online(false)
                    .build();

            User savedUser = userRepository.save(user);

            // Return user data (without password)
            Map<String, Object> response = new HashMap<>();
            response.put("id", savedUser.getId());
            response.put("username", savedUser.getUsername());
            response.put("phone", savedUser.getPhone());
            response.put("fullname", savedUser.getFullname());
            response.put("avatar", savedUser.getAvatar());
            response.put("email", savedUser.getEmail() != null ? savedUser.getEmail() : "");

            return ResponseEntity.ok(response);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(createErrorResponse("Lỗi khi đăng ký: " + e.getMessage()));
        }
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest request) {
        try {
            // Find user by phone or email
            Optional<User> userOpt = Optional.empty();
            if (request.getPhoneOrEmail() != null && !request.getPhoneOrEmail().trim().isEmpty()) {
                String phoneOrEmail = request.getPhoneOrEmail().trim();
                
                // Try phone first
                userOpt = userRepository.findByPhone(phoneOrEmail);
                if (!userOpt.isPresent()) {
                    // Try email
                    userOpt = userRepository.findByEmail(phoneOrEmail);
                    if (!userOpt.isPresent()) {
                        // Try username
                        userOpt = userRepository.findByUsername(phoneOrEmail);
                    }
                }
            } else {
                return ResponseEntity.badRequest().body(createErrorResponse("Số điện thoại hoặc email không được để trống"));
            }

            if (!userOpt.isPresent()) {
                return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                        .body(createErrorResponse("Tài khoản không tồn tại"));
            }

            User user = userOpt.get();

            // Verify password
            boolean passwordMatches = passwordEncoder.matches(request.getPassword(), user.getPassword());
            
            if (!passwordMatches) {
                return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                        .body(createErrorResponse("Mật khẩu không đúng"));
            }

            // Update online status
            user.setOnline(true);
            userRepository.save(user);

            // Return user data (without password)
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
                    .body(createErrorResponse("Lỗi khi đăng nhập: " + e.getMessage()));
        }
    }

    @PutMapping("/update-avatar")
    public ResponseEntity<?> updateAvatar(@RequestBody UpdateAvatarRequest request) {
        try {
            // Validate input
            if (request.getUserId() == null) {
                return ResponseEntity.badRequest().body(createErrorResponse("User ID không được để trống"));
            }

            if (request.getAvatar() == null || request.getAvatar().trim().isEmpty()) {
                return ResponseEntity.badRequest().body(createErrorResponse("Avatar URL không được để trống"));
            }

            // Find user
            Optional<User> userOpt = userRepository.findById(request.getUserId());
            if (!userOpt.isPresent()) {
                return ResponseEntity.status(HttpStatus.NOT_FOUND)
                        .body(createErrorResponse("Người dùng không tồn tại"));
            }

            User user = userOpt.get();

            // Update avatar
            user.setAvatar(request.getAvatar().trim());
            User updatedUser = userRepository.save(user);

            // Return updated user data
            Map<String, Object> response = new HashMap<>();
            response.put("id", updatedUser.getId());
            response.put("username", updatedUser.getUsername());
            response.put("phone", updatedUser.getPhone());
            response.put("fullname", updatedUser.getFullname());
            response.put("avatar", updatedUser.getAvatar());
            response.put("email", updatedUser.getEmail() != null ? updatedUser.getEmail() : "");

            return ResponseEntity.ok(response);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(createErrorResponse("Lỗi khi cập nhật avatar: " + e.getMessage()));
        }
    }

    @PutMapping("/update-phone")
    public ResponseEntity<?> updatePhone(@RequestBody UpdatePhoneRequest request) {
        try {
            // Validate input
            if (request.getUserId() == null) {
                return ResponseEntity.badRequest().body(createErrorResponse("User ID không được để trống"));
            }

            if (request.getPhone() == null || request.getPhone().trim().isEmpty()) {
                return ResponseEntity.badRequest().body(createErrorResponse("Số điện thoại không được để trống"));
            }

            // Validate phone number format (10-11 digits)
            String phone = request.getPhone().trim();
            if (!phone.matches("^[0-9]{10,11}$")) {
                return ResponseEntity.badRequest().body(createErrorResponse("Số điện thoại không hợp lệ. Vui lòng nhập 10-11 chữ số"));
            }

            // Find user
            Optional<User> userOpt = userRepository.findById(request.getUserId());
            if (!userOpt.isPresent()) {
                return ResponseEntity.status(HttpStatus.NOT_FOUND)
                        .body(createErrorResponse("Người dùng không tồn tại"));
            }

            User user = userOpt.get();

            // Check if phone already exists for another user
            Optional<User> existingUserOpt = userRepository.findByPhone(phone);
            if (existingUserOpt.isPresent() && !existingUserOpt.get().getId().equals(user.getId())) {
                return ResponseEntity.badRequest().body(createErrorResponse("Số điện thoại đã được sử dụng bởi tài khoản khác"));
            }

            // Update phone
            user.setPhone(phone);
            User updatedUser = userRepository.save(user);

            // Return updated user data
            Map<String, Object> response = new HashMap<>();
            response.put("id", updatedUser.getId());
            response.put("username", updatedUser.getUsername());
            response.put("phone", updatedUser.getPhone());
            response.put("fullname", updatedUser.getFullname());
            response.put("avatar", updatedUser.getAvatar());
            response.put("email", updatedUser.getEmail() != null ? updatedUser.getEmail() : "");

            return ResponseEntity.ok(response);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(createErrorResponse("Lỗi khi cập nhật số điện thoại: " + e.getMessage()));
        }
    }

    private Map<String, String> createErrorResponse(String message) {
        Map<String, String> error = new HashMap<>();
        error.put("error", message);
        return error;
    }


    // DTOs
    public static class RegisterRequest {
        private String phone;
        private String password;
        private String fullname;
        private String email;
        private String avatar;

        // Getters and Setters
        public String getPhone() { return phone; }
        public void setPhone(String phone) { this.phone = phone; }

        public String getPassword() { return password; }
        public void setPassword(String password) { this.password = password; }

        public String getFullname() { return fullname; }
        public void setFullname(String fullname) { this.fullname = fullname; }

        public String getEmail() { return email; }
        public void setEmail(String email) { this.email = email; }

        public String getAvatar() { return avatar; }
        public void setAvatar(String avatar) { this.avatar = avatar; }
    }

    public static class LoginRequest {
        private String phoneOrEmail;
        private String password;

        // Getters and Setters
        public String getPhoneOrEmail() { return phoneOrEmail; }
        public void setPhoneOrEmail(String phoneOrEmail) { this.phoneOrEmail = phoneOrEmail; }

        public String getPassword() { return password; }
        public void setPassword(String password) { this.password = password; }
    }

    public static class UpdatePhoneRequest {
        private Long userId;
        private String phone;

        // Getters and Setters
        public Long getUserId() { return userId; }
        public void setUserId(Long userId) { this.userId = userId; }

        public String getPhone() { return phone; }
        public void setPhone(String phone) { this.phone = phone; }
    }

    public static class UpdateAvatarRequest {
        private Long userId;
        private String avatar;

        // Getters and Setters
        public Long getUserId() { return userId; }
        public void setUserId(Long userId) { this.userId = userId; }

        public String getAvatar() { return avatar; }
        public void setAvatar(String avatar) { this.avatar = avatar; }
    }
}


package com.data.backend.config;

import com.data.backend.entity.User;
import com.data.backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
public class DataInitializer implements CommandLineRunner {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        // Tạo tài khoản test nếu chưa tồn tại
        createTestUser();
    }

    private void createTestUser() {
        // Kiểm tra xem tài khoản test đã tồn tại chưa
        String testEmail = "test@gmail.com";
        String testPhone = "0123456789";
        
        if (!userRepository.existsByEmail(testEmail) && !userRepository.existsByPhone(testPhone)) {
            // Tạo tài khoản test
            User testUser = User.builder()
                    .username(testEmail)
                    .phone(testPhone)
                    .password(passwordEncoder.encode("123456")) // Mật khẩu: 123456
                    .fullname("Test User")
                    .email(testEmail)
                    .online(false)
                    .build();

            userRepository.save(testUser);
            System.out.println("========================================");
            System.out.println("Đã tạo tài khoản test:");
            System.out.println("Email/Username: test@gmail.com");
            System.out.println("Phone: 0123456789");
            System.out.println("Password: 123456");
            System.out.println("Fullname: Test User");
            System.out.println("========================================");
        } else {
            System.out.println("Tài khoản test đã tồn tại!");
        }
    }
}

package com.data.backend.repository;

import com.data.backend.entity.BlockedUser;
import com.data.backend.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface BlockedUserRepository extends JpaRepository<BlockedUser, Long> {
    List<BlockedUser> findByUser(User user);
    Optional<BlockedUser> findByUserAndBlockedUser(User user, User blockedUser);
    boolean existsByUserAndBlockedUser(User user, User blockedUser);
    void deleteByUserAndBlockedUser(User user, User blockedUser);
}


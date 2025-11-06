package com.data.backend.repository;

import com.data.backend.entity.FriendRequest;
import com.data.backend.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface FriendRequestRepository extends JpaRepository<FriendRequest, Long> {
    List<FriendRequest> findByToUserAndStatus(User toUser, FriendRequest.FriendRequestStatus status);
    List<FriendRequest> findByFromUserAndStatus(User fromUser, FriendRequest.FriendRequestStatus status);
    Optional<FriendRequest> findByFromUserAndToUser(User fromUser, User toUser);
    boolean existsByFromUserAndToUser(User fromUser, User toUser);
}


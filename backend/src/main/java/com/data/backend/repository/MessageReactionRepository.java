package com.data.backend.repository;

import com.data.backend.entity.MessageReaction;
import com.data.backend.entity.Message;
import com.data.backend.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface MessageReactionRepository extends JpaRepository<MessageReaction, Long> {
    List<MessageReaction> findByMessage(Message message);
    Optional<MessageReaction> findByMessageAndUser(Message message, User user);
    void deleteByMessageAndUser(Message message, User user);
}


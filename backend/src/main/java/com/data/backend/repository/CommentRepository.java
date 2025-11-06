package com.data.backend.repository;

import com.data.backend.entity.Comment;
import com.data.backend.entity.Post;
import com.data.backend.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface CommentRepository extends JpaRepository<Comment, Long> {
    List<Comment> findByPostOrderByCreatedAtAsc(Post post);
    List<Comment> findByUserOrderByCreatedAtDesc(User user);
    long countByPost(Post post);
}


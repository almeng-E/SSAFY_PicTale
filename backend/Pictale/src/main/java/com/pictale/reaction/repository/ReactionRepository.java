package com.pictale.reaction.repository;

import com.pictale.reaction.domain.Reaction;
import com.pictale.tale.domain.Tale;
import com.pictale.user.domain.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface ReactionRepository extends JpaRepository<Reaction, Long> {
    boolean existsByUserAndTale(User user, Tale tale);

}
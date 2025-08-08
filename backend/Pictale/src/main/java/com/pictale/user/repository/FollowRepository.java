package com.pictale.user.repository;

import com.pictale.user.domain.Follow;
import com.pictale.user.domain.User;
import io.lettuce.core.dynamic.annotation.Param;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;
import java.util.Optional;

public interface FollowRepository extends JpaRepository<Follow, Long> {

    boolean existsByFollowerAndFollowee(User follower, User followee);

    Optional<Follow> findByFollowerAndFollowee(User follower, User followee);

    @Query("SELECT f FROM Follow f JOIN FETCH f.followee WHERE f.follower = :user") //내가 따라가는사람들
    List<Follow> findAllWithFolloweeByFollower(@Param("user") User user);

    @Query("SELECT COUNT(f) FROM Follow f WHERE f.followee = :user") //나를 따라다니는사람 수
    int countByFollowee(@Param("user") User user);
}

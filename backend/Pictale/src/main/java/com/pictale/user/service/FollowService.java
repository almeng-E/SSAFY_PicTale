package com.pictale.user.service;

import com.pictale.user.dto.response.GetFollowListResponseDto;

import java.util.List;

public interface FollowService {
    int countUserFollowers(String email);
    void follow(String followerEmail, String followerNickname);
    void deleteFollow(String followerEmail,String followeeEmail);

    List<GetFollowListResponseDto> getFollowList(String email);
}

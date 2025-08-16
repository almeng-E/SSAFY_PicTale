package com.pictale.user.service;

import com.pictale.auth.exception.UserNotFoundException;
import com.pictale.notice.domain.Notice;
import com.pictale.notice.repository.NoticeRepository;
import com.pictale.notice.sse.SseEmitterManager;
import com.pictale.user.domain.Follow;
import com.pictale.user.domain.User;
import com.pictale.user.dto.response.GetFollowListResponseDto;
import com.pictale.user.exception.FollowNotFoundException;
import com.pictale.user.repository.FollowRepository;
import com.pictale.user.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional
public class FollowerServiceImpl implements FollowService{
    private final UserRepository userRepository;
    private final FollowRepository followRepository;
    private final SseEmitterManager emitterManager;
    private final NoticeRepository noticeRepository;

    @Override
    public int countUserFollowers(String email) {
        User user = userRepository.findByEmail(email).orElseThrow(UserNotFoundException::new);
        return followRepository.countByFollowee(user);
    }

    @Override
    public void follow(String followerEmail, String followerNickname) {
        User followerUser = userRepository.findByEmail(followerEmail).orElseThrow(UserNotFoundException::new);
        User followeeUser = userRepository.findByNickname(followerNickname).orElseThrow(UserNotFoundException::new);

        if(!followRepository.existsByFollowerAndFollowee(followerUser,followeeUser)){
            followRepository.save(Follow.of(followerUser,followeeUser));
            noticeRepository.save(new Notice(followerUser.getNickname() + "님이 작가님을 팔로우합니다.",followeeUser, LocalDateTime.now()));
            emitterManager.sendToUser(followeeUser.getEmail(),"notice","💖 " + followerUser.getNickname() + "님이 작가님을 팔로우합니다.");
        }

    }

    @Override
    public void deleteFollow(String followerEmail, String followNickname) {
        User follower = userRepository.findByEmail(followerEmail)
                .orElseThrow(UserNotFoundException::new);
        User followee = userRepository.findByNickname(followNickname)
                .orElseThrow(UserNotFoundException::new);

        Follow follow = followRepository.findByFollowerAndFollowee(follower, followee)
                .orElseThrow(FollowNotFoundException::new);

        followRepository.delete(follow);
    }

    public List<GetFollowListResponseDto> getFollowList(String email){
        User user = userRepository.findByEmail(email).orElseThrow(UserNotFoundException::new);
        List<Follow> followList = followRepository.findAllWithFolloweeByFollower(user);

        List<GetFollowListResponseDto> followListResponseDtos = new ArrayList<>();

        for(Follow follow: followList){
            String followEmail = follow.getFollowee().getEmail();
            String followNickName = follow.getFollowee().getNickname();

            GetFollowListResponseDto responseDto = new GetFollowListResponseDto(followEmail,followNickName);
            followListResponseDtos.add(responseDto);
        }

        return followListResponseDtos;

    }
}

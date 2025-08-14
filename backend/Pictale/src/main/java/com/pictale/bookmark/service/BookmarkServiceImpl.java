package com.pictale.bookmark.service;

import com.pictale.auth.exception.UserNotFoundException;
import com.pictale.bookmark.domain.Bookmark;
import com.pictale.bookmark.dto.request.BookmarkRequestDto;
import com.pictale.bookmark.dto.response.BookmarkedListResponseDto;
import com.pictale.bookmark.exception.AlreadyBookmarkedException;
import com.pictale.bookmark.exception.NotFoundBookmarkException;
import com.pictale.bookmark.repository.BookmarkRepository;
import com.pictale.tale.domain.Tale;
import com.pictale.tale.repository.TaleRepository;
import com.pictale.user.domain.User;
import com.pictale.user.repository.UserRepository;
import lombok.AllArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@AllArgsConstructor
@Transactional
public class BookmarkServiceImpl implements BookmarkService{
    private final BookmarkRepository bookmarkRepository;
    private final UserRepository userRepository;
    private final TaleRepository taleRepository;

    @Override
    public void doBookmark(String email,BookmarkRequestDto bookmarkRequestDto) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(UserNotFoundException::new);
        Tale tale = taleRepository.findById(bookmarkRequestDto.getTaleId())
                .orElseThrow(() -> new IllegalArgumentException("그림책을 찾을 수 없습니다."));
        if(bookmarkRepository.existsByUserUserIdAndTaleTaleId(user.getUserId(),tale.getTaleId())){
            throw new AlreadyBookmarkedException();
        }

        Bookmark bookmark = new Bookmark(user,tale);
        bookmarkRepository.save(bookmark);
    }

    @Override
    public void deleteBookmark(String email, BookmarkRequestDto bookmarkRequestDto) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(UserNotFoundException::new);
        Tale tale = taleRepository.findById(bookmarkRequestDto.getTaleId())
                .orElseThrow(() -> new IllegalArgumentException("그림책을 찾을 수 없습니다."));
        if(!bookmarkRepository.existsByUserUserIdAndTaleTaleId(user.getUserId(),tale.getTaleId())){
            throw new NotFoundBookmarkException();
        }

        bookmarkRepository.deleteByUserUserIdAndTaleTaleId(user.getUserId(),tale.getTaleId());

    }

    @Override
    public Page<BookmarkedListResponseDto> getAllBookmarked(String email, String sort, Long subjectId, Pageable pageable) {
        User user = userRepository.findByEmail(email).orElseThrow(UserNotFoundException::new);

        if (sort.equalsIgnoreCase("popular"))
            return bookmarkRepository.findMyBookmarksPopular(email, subjectId, pageable);
        else
            return bookmarkRepository.findMyBookmarksLatest(email, subjectId, pageable);
        };

//        List<Bookmark> bookmarks = bookmarkRepository.findAllByUserUserId(user.getUserId());
//        List<BookmarkedListResponseDto> responseDtos = new ArrayList<>();
//        for(Bookmark bookmark : bookmarks){
//            Optional<Tale> optionalTale = taleRepository.findById(bookmark.getTale().getTaleId());
//            if (optionalTale.isEmpty()) {
//                continue;
//            }
//
//            Tale tale = optionalTale.get();
//            responseDtos.add(BookmarkedListResponseDto.of(tale));
//        }
//
//        return responseDtos;
//    }
}

package com.pictale.bookmark.domain;

import com.pictale.user.domain.User;
import com.pictale.tale.domain.Tale;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;

@Entity
@Table(name = "bookmarks")
@Getter
@AllArgsConstructor
public class Bookmark {

    @EmbeddedId
    private BookmarkId id;

    @ManyToOne(fetch = FetchType.LAZY)
    @MapsId("userId")
    @JoinColumn(name = "user_id")
    private User user;

    @ManyToOne(fetch = FetchType.LAZY)
    @MapsId("taleId")
    @JoinColumn(name = "tale_id")
    private Tale tale;

    public Bookmark() {
    }

    public Bookmark(User user, Tale tale) {
        this.user = user;
        this.tale = tale;
        this.id = new BookmarkId(user.getUserId(), tale.getTaleId());
    }

}

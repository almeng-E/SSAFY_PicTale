package com.pictale.bookmark.domain;

import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;
import java.io.Serializable;
import java.util.Objects;

@Embeddable
public class BookmarkId implements Serializable {

    @Column(name = "user_id")
    private Long userId;

    @Column(name = "tale_id")
    private Long taleId;

    public BookmarkId() {
    }

    public BookmarkId(Long userId, Long taleId) {
        this.userId = userId;
        this.taleId = taleId;
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof BookmarkId)) return false;
        BookmarkId that = (BookmarkId) o;
        return Objects.equals(userId, that.userId) &&
                Objects.equals(taleId, that.taleId);
    }

    @Override
    public int hashCode() {
        return Objects.hash(userId, taleId);
    }
}

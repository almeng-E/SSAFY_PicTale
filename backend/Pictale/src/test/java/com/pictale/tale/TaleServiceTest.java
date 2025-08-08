package com.pictale.tale;

import com.pictale.tale.dto.TaleListResponseDto;
import com.pictale.tale.dto.TaleListRequestDto;
import com.pictale.tale.repository.TaleRepository;
import com.pictale.tale.service.TaleServiceImpl;

import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.BDDMockito.given;

import java.time.LocalDateTime;
import java.util.List;

@ExtendWith(MockitoExtension.class)
public class TaleServiceTest {

    @Mock
    private TaleRepository taleRepository;

    @InjectMocks
    private TaleServiceImpl taleService;

    @DisplayName("공개된 모든 그림책을 조회한다.")
    @Test
    void getAllTales() {
        // given
        List<TaleListResponseDto> mockResult = List.of(
                new TaleListResponseDto(
                        "빨간 모자", "cover.jpg", true, "할머니 집", LocalDateTime.now(), "동화", "혜윤")
        );
        given(taleRepository.findAllPublishedTales()).willReturn(mockResult);

        // when
        List<TaleListResponseDto> result = taleService.getAllPublishedTales(new TaleListRequestDto());

        // then
        assertThat(result).hasSize(1);
        assertThat(result.get(0).getTaleTitle()).isEqualTo("빨간 모자");
    }

}

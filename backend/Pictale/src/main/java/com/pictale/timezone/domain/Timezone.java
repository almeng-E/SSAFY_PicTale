package com.pictale.timezone.domain;

import com.pictale.timezone.dto.request.TimezoneRequestDto;
import jakarta.persistence.*;
import lombok.AccessLevel;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Entity
@Getter
@Table(name = "timezones")
@AllArgsConstructor
@NoArgsConstructor(access = AccessLevel.PROTECTED)
public class Timezone {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "timezone_id")
    private Long timezoneId;

    @Column(name = "timezone_name", nullable = false)
    private String timezoneName;

    @Column(name = "timezone_name_kr", nullable = false)
    private String timezoneNameKr;

    public static Timezone of(TimezoneRequestDto timezoneRequestDto){
        return new Timezone(null, timezoneRequestDto.getTimezoneName(),timezoneRequestDto.getTimezoneNameKr());
    }

}

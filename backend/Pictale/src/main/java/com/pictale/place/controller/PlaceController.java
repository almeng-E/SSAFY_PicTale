package com.pictale.place.controller;

import com.pictale.place.domain.Place;
import com.pictale.place.dto.response.PlaceResponseDto;
import com.pictale.place.service.PlaceService;
import com.pictale.place.service.PlaceServiceImpl;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/places")
public class PlaceController {

    private final PlaceService placeService;

    @GetMapping
    public ResponseEntity<List<PlaceResponseDto>> getPlaces(@RequestParam(required = false) Long subjectId) {
        List<PlaceResponseDto> responseDtos;

        if (subjectId != null) {
            responseDtos = placeService.getPlacesBySubjectId(subjectId);
        } else {
            responseDtos = placeService.getAllPlaces();
        }

        return ResponseEntity.ok(responseDtos);
    }


    @GetMapping("/{placeId}")
    public ResponseEntity<PlaceResponseDto> getPlace(@PathVariable Long placeId){
        return ResponseEntity.ok(placeService.getPlaceById(placeId));
    }

}

package com.pictale.scene;

import com.pictale.element.domain.Element;
import com.pictale.element.repository.ElementRepository;
import com.pictale.place.domain.Place;
import com.pictale.place.repository.PlaceRepository;
import com.pictale.scenario.domain.Scenario;
import com.pictale.scenario.repository.ScenarioRepository;
import com.pictale.scene.domain.Scene;
import com.pictale.scene.dto.request.SceneCreateRequestDto;
import com.pictale.scene.dto.request.SceneDeleteRequestDto;
import com.pictale.scene.dto.request.SceneUpdateRequestDto;
import com.pictale.scene.dto.response.SceneResponseDto;
import com.pictale.scene.exception.SceneNotFoundException;
import com.pictale.scene.repository.SceneRepository;
import com.pictale.scene.service.SceneService;
import com.pictale.scene.service.SceneServiceImpl;
import com.pictale.sentence.domain.Sentence;
import com.pictale.sentence.repository.SentenceRepository;
import com.pictale.subject.domain.Subject;
import com.pictale.timezone.domain.Timezone;
import com.pictale.timezone.repository.TimezoneRepository;
import com.pictale.user.domain.User;
import com.pictale.user.repository.UserRepository;
import com.pictale.word.domain.Word;
import com.pictale.wordgroup.domain.WordGroup;
import com.pictale.wordimage.domain.WordImage;
import com.pictale.wordimage.repository.WordImageRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContext;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.test.util.ReflectionTestUtils;

import java.util.List;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.Mockito.*;

class SceneServiceTest {

    private SceneRepository sceneRepository;
    private SentenceRepository sentenceRepository;
    private ElementRepository elementRepository;
    private PlaceRepository placeRepository;
    private TimezoneRepository timezoneRepository;
    private ScenarioRepository scenarioRepository;
    private WordImageRepository wordImageRepository;
    private UserRepository userRepository;
    private SceneService sceneService;

    @BeforeEach
    void setUp() {
        sceneRepository = mock(SceneRepository.class);
        sentenceRepository = mock(SentenceRepository.class);
        elementRepository = mock(ElementRepository.class);
        placeRepository = mock(PlaceRepository.class);
        timezoneRepository = mock(TimezoneRepository.class);
        scenarioRepository = mock(ScenarioRepository.class);
        wordImageRepository = mock(WordImageRepository.class);
        userRepository = mock(UserRepository.class);

        sceneService = new SceneServiceImpl(
                sceneRepository,
                sentenceRepository,
                elementRepository,
                placeRepository,
                timezoneRepository,
                scenarioRepository,
                wordImageRepository,
                userRepository
        );
    }

    @Test
    void createScene_success() {
        // given
        SceneCreateRequestDto requestDto = new SceneCreateRequestDto(1L, 2L, 3L, 1L);

        Scenario scenario = mock(Scenario.class);
        Place place = mock(Place.class);
        Timezone timezone = mock(Timezone.class);

        when(scenarioRepository.findById(1L)).thenReturn(Optional.of(scenario));
        when(placeRepository.findById(2L)).thenReturn(Optional.of(place));
        when(timezoneRepository.findById(3L)).thenReturn(Optional.of(timezone));

        // when
        sceneService.createScene(requestDto);

        // then
        verify(sceneRepository, times(1)).save(any(Scene.class));
    }

    @Test
    void getScene_success() {
        // given
        Long sceneId = 1L;
        String email = "test@example.com";
        Long userId = 42L;

        // 1. SecurityContext mocking
        UsernamePasswordAuthenticationToken authentication =
                new UsernamePasswordAuthenticationToken(email, null, List.of());
        SecurityContext context = SecurityContextHolder.createEmptyContext();
        context.setAuthentication(authentication);
        SecurityContextHolder.setContext(context);

        // 2. User
        User mockUser = mock(User.class);
        when(mockUser.getUserId()).thenReturn(userId);
        when(userRepository.findByEmail(email)).thenReturn(Optional.of(mockUser));

        // 3. Scene
        Scene scene = mock(Scene.class);
        when(scene.getSceneSeq()).thenReturn(1L);
        when(scene.getTimezone()).thenReturn(new Timezone(5L, "noon", "낮"));
        when(scene.getPlace()).thenReturn(new Place(1L, new Subject(50L, "일상"), "playground", "놀이터"));
        when(sceneRepository.findById(sceneId)).thenReturn(Optional.of(scene));

        // 4. Sentence
        Sentence sentence = mock(Sentence.class);
        when(sentence.getSentenceId()).thenReturn(10L);
        when(sentence.getSentenceSeq()).thenReturn(1L);
        when(sentenceRepository.findByScene_SceneIdOrderBySentenceSeqAsc(sceneId))
                .thenReturn(List.of(sentence));

        // 5. Element
        Element element = mock(Element.class);
        when(element.getWordSeq()).thenReturn(1L);
        Word word = mock(Word.class);
        when(element.getWord()).thenReturn(word);

        WordGroup wordGroup = mock(WordGroup.class);
        when(word.getWordId()).thenReturn(100L);
        when(word.getWord()).thenReturn("뛰다");
        when(word.getWordGroup()).thenReturn(wordGroup);
        when(wordGroup.getWordGroup()).thenReturn("행동");

        WordImage wordImage = mock(WordImage.class);
        when(element.getWordImage()).thenReturn(wordImage);
        when(wordImage.getWordImageId()).thenReturn(999L);

        when(elementRepository.findBySentenceIdOrderByWordSeq(10L)).thenReturn(List.of(element));
        when(wordImageRepository.findByWordImageIdAndUser_UserId(999L, userId)).thenReturn(Optional.of(wordImage));

        // when
        SceneResponseDto result = sceneService.getScene(sceneId);

        // then
        assertThat(result.getSceneSeq()).isEqualTo(1L);
        assertThat(result.getTimezoneNameKr()).isEqualTo("낮");
        assertThat(result.getPlaceNameKr()).isEqualTo("놀이터");
        assertThat(result.getSentences()).hasSize(1);
        assertThat(result.getSentences().getFirst().getElements()).hasSize(1);

        // cleanup
        SecurityContextHolder.clearContext();
    }

    @Test
    void updateScene_success() {
        // given
        Scene scene = mock(Scene.class);
        Place place = mock(Place.class);
        Timezone timezone = mock(Timezone.class);

        when(sceneRepository.findById(1L)).thenReturn(Optional.of(scene));
        when(placeRepository.findById(2L)).thenReturn(Optional.of(place));
        when(timezoneRepository.findById(3L)).thenReturn(Optional.of(timezone));

        SceneUpdateRequestDto requestDto = new SceneUpdateRequestDto();
        ReflectionTestUtils.setField(requestDto, "sceneId", 1L);
        ReflectionTestUtils.setField(requestDto, "sceneSeq", 99L);
        ReflectionTestUtils.setField(requestDto, "placeId", 2L);
        ReflectionTestUtils.setField(requestDto, "timezoneId", 3L);

        // when
        sceneService.updateScene(requestDto);

        // then
        verify(scene).updateScene(99L, timezone, place);
    }

    @Test
    void updateScene_fail_whenSceneNotFound() {
        // given
        when(sceneRepository.findById(1L)).thenReturn(Optional.empty());

        SceneUpdateRequestDto requestDto = new SceneUpdateRequestDto();
        ReflectionTestUtils.setField(requestDto, "sceneId", 1L);
        ReflectionTestUtils.setField(requestDto, "sceneSeq", 99L);
        ReflectionTestUtils.setField(requestDto, "placeId", 2L);
        ReflectionTestUtils.setField(requestDto, "timezoneId", 3L);

        // when & then
        assertThatThrownBy(() -> sceneService.updateScene(requestDto))
                .isInstanceOf(SceneNotFoundException.class);
    }

    @Test
    void deleteScene_success() {
        // given
        Scene scene = mock(Scene.class);
        when(sceneRepository.findById(1L)).thenReturn(Optional.of(scene));

        SceneDeleteRequestDto requestDto = new SceneDeleteRequestDto(1L);

        // when
        sceneService.deleteScene(requestDto);

        // then
        verify(sceneRepository, times(1)).delete(scene);
    }

}

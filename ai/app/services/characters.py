# app/services/characters.py

from typing import Optional

SUBJECT_HINTS_EN = {
    "임금님": "a wise king wearing a simple crown and long robe",
    "강아지": "a playful small dog with floppy ears and a wagging tail",
    "토끼": "a gentle white rabbit with long soft ears",
    "아이": "a child around six years old with a round, friendly face",
    "친구": "a same-age friend with a cheerful smile and tidy clothes",
    "선생님": "a kind teacher with glasses and a tidy outfit",
    "꽃": "an anthropomorphic flower with a smiling face and bright petals",
    "나무": "an anthropomorphic tree with friendly eyes on the trunk",
    "엄마": "a warm mother with a gentle smile and comfortable clothes",
    "사람": "a friendly adult with neutral features and simple clothing",
    "어른": "a caring adult with calm expression and neat attire",
    "동물": "a friendly animal mascot with round eyes and soft features",
    "나": "a first-person child protagonist about six years old",
    "아기": "a baby with chubby cheeks and bright curious eyes",
    "식물": "an anthropomorphic plant with leaves shaped like hands",
    "오리": "a cheerful yellow duck with an orange beak",
    "고양이": "a curious small cat with short ears and a striped tail",
    "말": "a gentle pony with a short mane and kind eyes",
    "닭": "a plump chicken with a red comb and round body",
    "곰": "a friendly brown bear with round ears and a soft belly",
    "거북이": "a small turtle with a patterned shell and bright eyes",
    "사자": "a brave lion cub with a fluffy mini mane",
    "참새": "a tiny sparrow with a round body and quick wings",
    "호랑이": "a playful tiger cub with orange fur and black stripes",
    "민들레": "an anthropomorphic dandelion puff with a smiling face",
    "여우": "a clever red fox with a fluffy tail and sharp ears",
    "늑대": "a brave gray wolf with upright ears and a bushy tail",
    "형": "an older brother with a bright smile and casual clothes",
    "돼지": "a cute pink piglet with a round nose and curly tail",
    "누나": "an older sister with tied-back hair and a kind expression",
    "아빠": "a gentle father figure in a comfy sweater",
    "동생": "a younger sibling with big curious eyes",
    "나라": "a child symbolizing the country, wearing flag-colored accessories",
    "우리나라": "a child representing our country with flag-colored scarf",
    "왕자님": "a young prince with a small crown and cape",
    "아기들": "a group of babies with tiny hands and giggles",
    "공주님": "a young princess with a tiara and a simple dress",
    "해님": "a smiling sun with warm rays and friendly eyes",
    "별님": "a twinkling star with a cheerful face",
    "해바라기": "an anthropomorphic sunflower with a big round face",
    "장미": "an anthropomorphic rose with layered red petals",
    "소년": "a little boy around six with short hair and bright eyes",
    "소녀": "a little girl around six with bobbed hair and a ribbon",
    "어린이": "a kid around six with a round face and comfy clothes",
    "꼬마": "a tiny child with a backpack and eager smile",
    "부모님": "a kind parent pair, standing close together and smiling",
    "풀": "an anthropomorphic tuft of grass with tiny eyes",
    "나뭇잎": "an anthropomorphic leaf with a small smile and visible veins",
    "열매": "an anthropomorphic fruit with glossy skin and cute eyes",
}

def make_protagonist_hint_en(top_word_ko: Optional[str]) -> Optional[str]:
    """한글 주인공 단어를 영어 힌트 문장으로 매핑. 없으면 None."""
    if not top_word_ko:
        return None
    return SUBJECT_HINTS_EN.get(top_word_ko)

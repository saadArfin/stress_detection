import re
from typing import Dict


FEATURE_NAMES = [
    "char_len",
    "word_count",
    "uppercase",
    "exclam",
    "question",
    "self_focus",
    "stress_words",
    "calm_score",
    "trauma_score",
    "confusion_score",
]

CALM_WORDS = [
    "i'm fine",
    "im fine",
    "i am fine",
    "not afraid",
    "i'm okay",
    "im okay",
    "i dont care",
    "i'm not worried",
    "its okay",
    "its okay",
    "doesn't bother",
]
TRAUMA_WORDS = [
    "abuse",
    "abusive",
    "trauma",
    "gaslighting",
    "narcissistic",
    "hit",
    "shoved",
    "yelled",
    "childhood",
    "survivor",
    "psychological",
    "physical abuse",
]
CONFUSION_WORDS = [
    "confused",
    "i dont understand",
    "i dont understand",
    "i feel lost",
    "i dont know",
    "i dont know",
]


def preprocess_text(text: str) -> str:
    return str(text)


def extract_handcrafted_features(text: str) -> Dict[str, float]:
    clean_text = preprocess_text(text)
    text_lower = clean_text.lower()

    return {
        "char_len": float(len(clean_text)),
        "word_count": float(len(clean_text.split())),
        "uppercase": float(sum(char.isupper() for char in clean_text)),
        "exclam": float(clean_text.count("!")),
        "question": float(clean_text.count("?")),
        "self_focus": float(len(re.findall(r"\bi\b", text_lower))),
        "stress_words": float(
            len(re.findall(r"\b(feel|stress|anxious|tired|overwhelmed)\b", text_lower))
        ),
        "calm_score": float(sum(word in text_lower for word in CALM_WORDS)),
        "trauma_score": float(sum(word in text_lower for word in TRAUMA_WORDS)),
        "confusion_score": float(sum(word in text_lower for word in CONFUSION_WORDS)),
    }


def feature_vector(text: str, feature_names: list[str] | None = None) -> list[float]:
    values = extract_handcrafted_features(text)
    names = feature_names or FEATURE_NAMES
    return [values[name] for name in names]

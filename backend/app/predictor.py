import json
from pathlib import Path
from typing import Any

import joblib
import numpy as np
import xgboost as xgb
from sentence_transformers import SentenceTransformer

from app.preprocessing import FEATURE_NAMES, feature_vector, preprocess_text
from app.schemas import PredictResponse


class StressPredictor:
    def __init__(self, artifacts_dir: Path) -> None:
        self.artifacts_dir = artifacts_dir
        self.encoder: SentenceTransformer | None = None
        self.scaler: Any = None
        self.classifier: Any = None
        self.threshold = 0.5
        self.feature_names = FEATURE_NAMES
        self.metadata: dict[str, Any] = {}

    def load(self) -> None:
        config = self._read_json("config.json", default={})
        self.metadata = config
        self.threshold = float(config.get("threshold", config.get("decision_threshold", 0.5)))
        self.feature_names = self._load_feature_names()

        self.encoder = SentenceTransformer(str(self.artifacts_dir / "mpnet_contrastive_ft"))
        self.scaler = joblib.load(self.artifacts_dir / "scaler_pair.pkl")

        classifier = xgb.XGBClassifier()
        classifier.load_model(str(self.artifacts_dir / "xgb_pair_extra.json"))
        self.classifier = classifier

    @property
    def is_loaded(self) -> bool:
        return self.encoder is not None and self.scaler is not None and self.classifier is not None

    def predict(self, raw_text: str) -> PredictResponse:
        if not self.is_loaded:
            raise RuntimeError("Model artifacts are not loaded")

        text = preprocess_text(raw_text)
        embedding = self.encoder.encode(
            [text],
            convert_to_numpy=True,
            normalize_embeddings=False,
        )
        scaled_embedding = self.scaler.transform(np.asarray(embedding, dtype=np.float32))
        handcrafted = np.asarray([feature_vector(text, self.feature_names)], dtype=np.float32)
        model_input = np.concatenate([scaled_embedding, handcrafted], axis=1)

        probability = self._positive_probability(model_input)
        predicted_label = "stress" if probability >= self.threshold else "no_stress"
        confidence = probability if predicted_label == "stress" else 1.0 - probability

        return PredictResponse(
            predicted_label=predicted_label,
            confidence=round(float(confidence), 4),
            risk_level=self._risk_level(probability),
            threshold_used=round(float(self.threshold), 4),
        )

    def _positive_probability(self, model_input: np.ndarray) -> float:
        proba = self.classifier.predict_proba(model_input)
        if proba.ndim == 2 and proba.shape[1] > 1:
            return float(proba[0, 1])
        return float(proba.ravel()[0])

    def _risk_level(self, probability: float) -> str:
        if probability >= max(self.threshold, 0.75):
            return "high"
        if probability >= self.threshold:
            return "moderate"
        return "low"

    def _read_json(self, name: str, default: Any) -> Any:
        path = self.artifacts_dir / name
        if not path.exists():
            return default
        with path.open("r", encoding="utf-8") as file:
            return json.load(file)

    def _load_feature_names(self) -> list[str]:
        schema = self._read_json("feature_schema.json", default=None)
        if schema is None:
            return FEATURE_NAMES

        if isinstance(schema, list):
            names = schema
        elif isinstance(schema, dict):
            names = (
                schema.get("handcrafted_features")
                or schema.get("feature_order")
                or schema.get("extra_features")
                or schema.get("feature_names")
                or schema.get("features")
                or schema.get("columns")
                or schema.get("names")
                or FEATURE_NAMES
            )
        else:
            names = FEATURE_NAMES

        handcrafted = [name for name in names if name in FEATURE_NAMES]
        return handcrafted or FEATURE_NAMES

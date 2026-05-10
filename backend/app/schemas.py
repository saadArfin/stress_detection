from pydantic import BaseModel, Field, field_validator


class PredictRequest(BaseModel):
    text: str = Field(..., min_length=1, max_length=8000)

    @field_validator("text")
    @classmethod
    def text_must_not_be_blank(cls, value: str) -> str:
        if not value.strip():
            raise ValueError("Text must not be blank")
        return value


class PredictResponse(BaseModel):
    predicted_label: str
    confidence: float
    risk_level: str
    threshold_used: float


class HealthResponse(BaseModel):
    status: str
    model_loaded: bool

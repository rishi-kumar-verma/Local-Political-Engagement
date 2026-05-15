from typing import List, Optional
from pydantic import BaseModel, Field
from .bson_compat import ObjectId

class PyObjectId(ObjectId):
    @classmethod
    def __get_validators__(cls):
        yield cls.validate

    @classmethod
    def validate(cls, v):
        if not ObjectId.is_valid(v):
            raise ValueError("Invalid objectid")
        return ObjectId(v)

class UserCreate(BaseModel):
    name: str
    aadhaar: str
    role: str = "citizen"
    ward_number: Optional[int] = None
    leader_id: Optional[str] = None

class UserOut(BaseModel):
    id: PyObjectId = Field(..., alias="_id")
    name: str
    aadhaar: str
    role: str
    ward_number: Optional[int]
    leader_id: Optional[str]
    approved: Optional[bool] = False
    rating_avg: Optional[float] = 0.0
    rating_count: Optional[int] = 0

    class Config:
        json_encoders = {ObjectId: str}
        allow_population_by_field_name = True

class PostCreate(BaseModel):
    observer_id: Optional[str]
    ward_number: int
    title: str
    description: str
    media: Optional[List[str]] = []
    politician_id: Optional[str] = None
    completed: Optional[bool] = False

class PostOut(BaseModel):
    id: PyObjectId = Field(..., alias="_id")
    observer_id: Optional[str]
    ward_number: int
    title: str
    description: str
    media: List[str] = []
    votes: int = 0
    politician_id: Optional[str] = None
    completed: bool = False

    class Config:
        json_encoders = {ObjectId: str}
        allow_population_by_field_name = True


class RatingCreate(BaseModel):
    politician_id: str
    score: int = Field(..., ge=1, le=5)
    comment: Optional[str] = None


class RatingOut(BaseModel):
    id: PyObjectId = Field(..., alias="_id")
    politician_id: str
    score: int
    comment: Optional[str]
    voter_id: Optional[str]

    class Config:
        json_encoders = {ObjectId: str}
        allow_population_by_field_name = True

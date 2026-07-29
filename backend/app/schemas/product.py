from datetime import datetime

from pydantic import BaseModel, ConfigDict, Field, HttpUrl


class ProductBase(BaseModel):
    name: str = Field(
        min_length=2,
        max_length=150,
        examples=["Lenovo IdeaPad Slim 3"],
    )

    brand: str = Field(
        min_length=2,
        max_length=100,
        examples=["Lenovo"],
    )

    category: str = Field(
        min_length=2,
        max_length=100,
        examples=["Laptop"],
    )

    description: str = Field(
        min_length=10,
        max_length=2000,
        examples=["A reliable laptop suitable for programming and everyday work."],
    )

    price: float = Field(
        gt=0,
        examples=[57999],
    )

    rating: float = Field(
        default=0.0,
        ge=0,
        le=5,
        examples=[4.4],
    )

    stock: int = Field(
        default=0,
        ge=0,
        examples=[15],
    )

    image_url: HttpUrl | None = Field(
        default=None,
        examples=["https://example.com/laptop.jpg"],
    )


class ProductCreate(ProductBase):
    pass


class ProductUpdate(BaseModel):
    name: str | None = Field(
        default=None,
        min_length=2,
        max_length=150,
    )

    brand: str | None = Field(
        default=None,
        min_length=2,
        max_length=100,
    )

    category: str | None = Field(
        default=None,
        min_length=2,
        max_length=100,
    )

    description: str | None = Field(
        default=None,
        min_length=10,
        max_length=2000,
    )

    price: float | None = Field(
        default=None,
        gt=0,
    )

    rating: float | None = Field(
        default=None,
        ge=0,
        le=5,
    )

    stock: int | None = Field(
        default=None,
        ge=0,
    )

    image_url: HttpUrl | None = None

    is_active: bool | None = None


class ProductResponse(ProductBase):
    model_config = ConfigDict(from_attributes=True)

    id: int
    is_active: bool
    created_at: datetime
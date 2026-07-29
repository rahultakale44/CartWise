from typing import Annotated

from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.database.database import get_db
from app.models.product import Product
from app.schemas.product import (
    ProductCreate,
    ProductResponse,
    ProductUpdate,
)


router = APIRouter(
    prefix="/api/products",
    tags=["Products"],
)


DatabaseSession = Annotated[Session, Depends(get_db)]


@router.post(
    "",
    response_model=ProductResponse,
    status_code=status.HTTP_201_CREATED,
)
def create_product(
    product_data: ProductCreate,
    db: DatabaseSession,
) -> Product:
    product = Product(
        name=product_data.name,
        brand=product_data.brand,
        category=product_data.category,
        description=product_data.description,
        price=product_data.price,
        rating=product_data.rating,
        stock=product_data.stock,
        image_url=(
            str(product_data.image_url)
            if product_data.image_url is not None
            else None
        ),
    )

    db.add(product)
    db.commit()
    db.refresh(product)

    return product


@router.get(
    "",
    response_model=list[ProductResponse],
)
def get_products(
    db: DatabaseSession,
    category: str | None = Query(default=None),
    brand: str | None = Query(default=None),
    minimum_price: float | None = Query(default=None, ge=0),
    maximum_price: float | None = Query(default=None, ge=0),
    skip: int = Query(default=0, ge=0),
    limit: int = Query(default=20, ge=1, le=100),
) -> list[Product]:
    statement = select(Product).where(Product.is_active.is_(True))

    if category:
        statement = statement.where(
            Product.category.ilike(f"%{category}%")
        )

    if brand:
        statement = statement.where(
            Product.brand.ilike(f"%{brand}%")
        )

    if minimum_price is not None:
        statement = statement.where(
            Product.price >= minimum_price
        )

    if maximum_price is not None:
        statement = statement.where(
            Product.price <= maximum_price
        )

    statement = statement.offset(skip).limit(limit)

    products = db.scalars(statement).all()

    return list(products)


@router.get(
    "/{product_id}",
    response_model=ProductResponse,
)
def get_product(
    product_id: int,
    db: DatabaseSession,
) -> Product:
    product = db.get(Product, product_id)

    if product is None or not product.is_active:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Product not found",
        )

    return product


@router.patch(
    "/{product_id}",
    response_model=ProductResponse,
)
def update_product(
    product_id: int,
    product_data: ProductUpdate,
    db: DatabaseSession,
) -> Product:
    product = db.get(Product, product_id)

    if product is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Product not found",
        )

    update_data = product_data.model_dump(
        exclude_unset=True,
    )

    if "image_url" in update_data and update_data["image_url"] is not None:
        update_data["image_url"] = str(update_data["image_url"])

    for field, value in update_data.items():
        setattr(product, field, value)

    db.commit()
    db.refresh(product)

    return product


@router.delete(
    "/{product_id}",
    status_code=status.HTTP_204_NO_CONTENT,
)
def delete_product(
    product_id: int,
    db: DatabaseSession,
) -> None:
    product = db.get(Product, product_id)

    if product is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Product not found",
        )

    db.delete(product)
    db.commit()
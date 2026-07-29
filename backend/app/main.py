from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.product_routes import router as product_router
from app.database.database import Base, engine

# Import models before create_all so SQLAlchemy knows about them.
from app.models.product import Product  # noqa: F401


Base.metadata.create_all(bind=engine)


app = FastAPI(
    title="CartWise API",
    description="AI-powered product discovery and shopping assistant",
    version="1.0.0",
)


app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


app.include_router(product_router)


@app.get("/", tags=["General"])
def root() -> dict[str, str]:
    return {
        "message": "CartWise API is running",
        "status": "success",
    }


@app.get("/health", tags=["General"])
def health_check() -> dict[str, str]:
    return {
        "status": "healthy",
        "service": "CartWise Backend",
    }
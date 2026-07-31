import { useEffect, useState } from "react";
import {
  ArrowLeft,
  Check,
  GitCompareArrows,
  PackageCheck,
  PackageX,
  ShieldCheck,
  ShoppingCart,
  Star,
} from "lucide-react";
import { Link, useParams } from "react-router-dom";

import { useCompare } from "../context/CompareContext.jsx";
import { getProductById } from "../services/productService.js";

function ProductDetails() {
  const { productId } = useParams();
  const { addToCompare, isSelected } = useCompare();

  const [product, setProduct] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadProduct() {
      try {
        setIsLoading(true);
        setError("");

        const data = await getProductById(productId, controller.signal);
        setProduct(data);
      } catch (requestError) {
        if (requestError.name !== "AbortError") {
          setError(
            requestError.message || "Unable to load product details.",
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    loadProduct();

    return () => controller.abort();
  }, [productId]);

  if (isLoading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#070b14] text-white">
        <div className="text-center">
          <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-white/10 border-t-violet-500" />
          <p className="mt-5 text-slate-400">Loading product details...</p>
        </div>
      </main>
    );
  }

  if (error || !product) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#070b14] px-6 text-white">
        <div className="max-w-md rounded-3xl border border-rose-400/20 bg-rose-400/5 p-10 text-center">
          <h1 className="text-2xl font-semibold">Product not available</h1>

          <p className="mt-3 text-slate-400">
            {error || "The requested product could not be found."}
          </p>

          <Link
            to="/products"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-3 font-semibold transition hover:bg-violet-500"
          >
            <ArrowLeft size={18} />
            Back to products
          </Link>
        </div>
      </main>
    );
  }

  const formattedPrice = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(product.price);

  const fallbackImage =
    "https://placehold.co/800x650/111827/e2e8f0?text=CartWise+Product";

  const isAvailable = product.stock > 0;
  const selectedForComparison = isSelected(product.id);

  return (
    <main className="min-h-screen bg-[#070b14] text-white">
      <header className="border-b border-white/10 bg-slate-950/60 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-8">
          <Link to="/" className="text-2xl font-bold tracking-tight">
            Cart<span className="text-violet-400">Wise</span>
          </Link>

          <div className="flex items-center gap-4">
            <Link
              to="/products"
              className="text-sm text-slate-300 transition hover:text-white"
            >
              Products
            </Link>

            <Link
              to="/compare"
              className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-medium transition hover:bg-white/10"
            >
              <GitCompareArrows size={17} />
              Compare
            </Link>
          </div>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-6 py-10 lg:px-8">
        <Link
          to="/products"
          className="inline-flex items-center gap-2 text-sm text-slate-400 transition hover:text-white"
        >
          <ArrowLeft size={17} />
          Back to products
        </Link>

        <div className="mt-8 grid gap-12 lg:grid-cols-2">
          <div className="overflow-hidden rounded-3xl border border-white/10 bg-slate-900">
            <img
              src={product.image_url || fallbackImage}
              alt={product.name}
              className="h-full min-h-[420px] w-full object-cover"
              onError={(event) => {
                event.currentTarget.onerror = null;
                event.currentTarget.src = fallbackImage;
              }}
            />
          </div>

          <div className="flex flex-col justify-center">
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full border border-violet-400/20 bg-violet-400/10 px-4 py-2 text-sm text-violet-300">
                {product.category}
              </span>

              <div className="flex items-center gap-1.5 rounded-full bg-amber-400/10 px-4 py-2 text-sm text-amber-300">
                <Star size={16} fill="currentColor" />
                {Number(product.rating || 0).toFixed(1)}
              </div>
            </div>

            <p className="mt-7 text-sm font-semibold uppercase tracking-[0.2em] text-violet-400">
              {product.brand}
            </p>

            <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
              {product.name}
            </h1>

            <p className="mt-6 text-lg leading-8 text-slate-400">
              {product.description}
            </p>

            <p className="mt-8 text-4xl font-bold">{formattedPrice}</p>

            <div className="mt-6 flex items-center gap-2">
              {isAvailable ? (
                <>
                  <PackageCheck className="text-emerald-400" size={21} />
                  <span className="font-medium text-emerald-400">
                    In stock — {product.stock} units available
                  </span>
                </>
              ) : (
                <>
                  <PackageX className="text-rose-400" size={21} />
                  <span className="font-medium text-rose-400">
                    Currently out of stock
                  </span>
                </>
              )}
            </div>

            <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.035] p-5">
              <div className="flex items-start gap-3">
                <ShieldCheck
                  size={22}
                  className="mt-0.5 shrink-0 text-violet-300"
                />

                <div>
                  <p className="font-semibold">CartWise purchase guidance</p>
                  <p className="mt-1 text-sm leading-6 text-slate-400">
                    Compare this product with another option before making your
                    final purchase decision.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <button
                type="button"
                disabled={!isAvailable}
                className="flex items-center justify-center gap-2 rounded-2xl bg-violet-600 px-6 py-4 font-semibold transition hover:bg-violet-500 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ShoppingCart size={19} />
                Add to cart
              </button>

              <button
                type="button"
                onClick={() => addToCompare(product)}
                disabled={selectedForComparison}
                className="flex items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-6 py-4 font-semibold transition hover:bg-white/10 disabled:cursor-not-allowed disabled:border-emerald-400/20 disabled:bg-emerald-400/10 disabled:text-emerald-300"
              >
                {selectedForComparison ? (
                  <>
                    <Check size={19} />
                    Added to compare
                  </>
                ) : (
                  <>
                    <GitCompareArrows size={19} />
                    Add to compare
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default ProductDetails;
import {
  ArrowRight,
  Check,
  Heart,
  PackageCheck,
  PackageX,
  Star,
} from "lucide-react";
import { Link } from "react-router-dom";

import { useCompare } from "../../context/CompareContext.jsx";

function ProductCard({ product }) {
  const { addToCompare, isSelected } = useCompare();

  const formattedPrice = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(product.price);

  const fallbackImage =
    "https://placehold.co/600x400/111827/e2e8f0?text=CartWise+Product";

  const isAvailable = product.stock > 0;
  const selectedForComparison = isSelected(product.id);

  function handleCompare() {
    addToCompare(product);
  }

  return (
    <article className="group overflow-hidden rounded-3xl border border-white/10 bg-white/[0.035] transition duration-300 hover:-translate-y-1 hover:border-violet-400/30 hover:bg-white/[0.055]">
      <div className="relative aspect-[4/3] overflow-hidden bg-slate-900">
        <img
          src={product.image_url || fallbackImage}
          alt={product.name}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          onError={(event) => {
            event.currentTarget.onerror = null;
            event.currentTarget.src = fallbackImage;
          }}
        />

        <button
          type="button"
          aria-label={`Add ${product.name} to wishlist`}
          className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-slate-950/70 text-slate-300 backdrop-blur transition hover:text-rose-400"
        >
          <Heart size={18} />
        </button>

        <div className="absolute left-4 top-4 rounded-full border border-white/10 bg-slate-950/75 px-3 py-1.5 text-xs font-medium backdrop-blur">
          {product.category}
        </div>
      </div>

      <div className="p-6">
        <div className="mb-3 flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-violet-300">
              {product.brand}
            </p>

            <h3 className="mt-1 line-clamp-2 text-xl font-semibold text-white">
              {product.name}
            </h3>
          </div>

          <div className="flex shrink-0 items-center gap-1 rounded-lg bg-amber-400/10 px-2.5 py-1.5 text-sm text-amber-300">
            <Star size={15} fill="currentColor" />
            {Number(product.rating || 0).toFixed(1)}
          </div>
        </div>

        <p className="line-clamp-3 min-h-[72px] text-sm leading-6 text-slate-400">
          {product.description}
        </p>

        <div className="mt-5 flex items-center justify-between gap-4">
          <p className="text-2xl font-bold tracking-tight">
            {formattedPrice}
          </p>

          <div
            className={`flex items-center gap-1.5 text-xs font-medium ${
              isAvailable ? "text-emerald-400" : "text-rose-400"
            }`}
          >
            {isAvailable ? (
              <>
                <PackageCheck size={16} />
                {product.stock} available
              </>
            ) : (
              <>
                <PackageX size={16} />
                Out of stock
              </>
            )}
          </div>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={handleCompare}
            disabled={selectedForComparison}
            className="flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold transition hover:bg-white/10 disabled:cursor-not-allowed disabled:border-emerald-400/20 disabled:bg-emerald-400/10 disabled:text-emerald-300"
          >
            {selectedForComparison ? (
              <>
                <Check size={16} />
                Selected
              </>
            ) : (
              "Compare"
            )}
          </button>

          <Link
            to={`/products/${product.id}`}
            className="flex items-center justify-center gap-2 rounded-xl bg-violet-600 px-4 py-3 text-sm font-semibold transition hover:bg-violet-500"
          >
            View details
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
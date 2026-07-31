import {
  ArrowLeft,
  GitCompareArrows,
  PackageCheck,
  PackageX,
  Star,
  Trash2,
} from "lucide-react";
import { Link } from "react-router-dom";

import { useCompare } from "../context/CompareContext.jsx";

function ComparisonValue({ children }) {
  return (
    <div className="border-t border-white/10 px-5 py-4 text-sm text-slate-300">
      {children}
    </div>
  );
}

function Compare() {
  const {
    compareProducts,
    removeFromCompare,
    clearComparison,
  } = useCompare();

  const fallbackImage =
    "https://placehold.co/600x400/111827/e2e8f0?text=CartWise+Product";

  return (
    <main className="min-h-screen bg-[#070b14] text-white">
      <header className="border-b border-white/10 bg-slate-950/60">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-8">
          <Link to="/" className="text-2xl font-bold tracking-tight">
            Cart<span className="text-violet-400">Wise</span>
          </Link>

          <Link
            to="/products"
            className="inline-flex items-center gap-2 text-sm text-slate-300 transition hover:text-white"
          >
            <ArrowLeft size={17} />
            Products
          </Link>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-6 py-14 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-violet-400/10 px-4 py-2 text-sm text-violet-300">
              <GitCompareArrows size={17} />
              Product comparison
            </div>

            <h1 className="mt-5 text-4xl font-bold tracking-tight">
              Compare your selected products
            </h1>

            <p className="mt-3 text-slate-400">
              Select up to two products to compare their important details.
            </p>
          </div>

          {compareProducts.length > 0 && (
            <button
              type="button"
              onClick={clearComparison}
              className="flex items-center gap-2 rounded-xl border border-rose-400/20 bg-rose-400/5 px-5 py-3 text-sm font-semibold text-rose-300 transition hover:bg-rose-400/10"
            >
              <Trash2 size={17} />
              Clear comparison
            </button>
          )}
        </div>

        {compareProducts.length === 0 && (
          <div className="mt-12 rounded-3xl border border-white/10 bg-white/[0.03] p-12 text-center">
            <GitCompareArrows
              size={52}
              className="mx-auto text-slate-600"
            />

            <h2 className="mt-5 text-2xl font-semibold">
              No products selected
            </h2>

            <p className="mx-auto mt-3 max-w-md text-slate-400">
              Open the product catalog and select products using the Compare
              button.
            </p>

            <Link
              to="/products"
              className="mt-7 inline-flex rounded-xl bg-violet-600 px-6 py-3 font-semibold transition hover:bg-violet-500"
            >
              Browse products
            </Link>
          </div>
        )}

        {compareProducts.length === 1 && (
          <div className="mt-12 rounded-3xl border border-amber-400/20 bg-amber-400/5 p-8 text-center">
            <p className="font-semibold text-amber-300">
              One more product is required
            </p>

            <p className="mt-2 text-sm text-slate-400">
              Select another product to complete the comparison.
            </p>

            <Link
              to="/products"
              className="mt-5 inline-flex rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold"
            >
              Select another product
            </Link>
          </div>
        )}

        {compareProducts.length > 0 && (
          <div
            className={`mt-12 grid gap-6 ${
              compareProducts.length === 2
                ? "lg:grid-cols-2"
                : "mx-auto max-w-xl"
            }`}
          >
            {compareProducts.map((product) => {
              const formattedPrice = new Intl.NumberFormat("en-IN", {
                style: "currency",
                currency: "INR",
                maximumFractionDigits: 0,
              }).format(product.price);

              return (
                <article
                  key={product.id}
                  className="overflow-hidden rounded-3xl border border-white/10 bg-white/[0.035]"
                >
                  <div className="aspect-[16/10] overflow-hidden bg-slate-900">
                    <img
                      src={product.image_url || fallbackImage}
                      alt={product.name}
                      className="h-full w-full object-cover"
                      onError={(event) => {
                        event.currentTarget.onerror = null;
                        event.currentTarget.src = fallbackImage;
                      }}
                    />
                  </div>

                  <div className="p-6">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-sm text-violet-300">
                          {product.brand}
                        </p>

                        <h2 className="mt-1 text-2xl font-semibold">
                          {product.name}
                        </h2>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeFromCompare(product.id)}
                        aria-label={`Remove ${product.name}`}
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-rose-400/20 bg-rose-400/5 text-rose-300 transition hover:bg-rose-400/10"
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  </div>

                  <ComparisonValue>
                    <span className="text-slate-500">Category:</span>{" "}
                    {product.category}
                  </ComparisonValue>

                  <ComparisonValue>
                    <span className="text-slate-500">Price:</span>{" "}
                    <span className="font-semibold text-white">
                      {formattedPrice}
                    </span>
                  </ComparisonValue>

                  <ComparisonValue>
                    <span className="inline-flex items-center gap-2">
                      <Star
                        size={16}
                        className="text-amber-300"
                        fill="currentColor"
                      />
                      Rating: {Number(product.rating || 0).toFixed(1)}
                    </span>
                  </ComparisonValue>

                  <ComparisonValue>
                    <span className="inline-flex items-center gap-2">
                      {product.stock > 0 ? (
                        <>
                          <PackageCheck
                            size={17}
                            className="text-emerald-400"
                          />
                          {product.stock} units available
                        </>
                      ) : (
                        <>
                          <PackageX
                            size={17}
                            className="text-rose-400"
                          />
                          Out of stock
                        </>
                      )}
                    </span>
                  </ComparisonValue>

                  <ComparisonValue>
                    {product.description}
                  </ComparisonValue>

                  <div className="p-5">
                    <Link
                      to={`/products/${product.id}`}
                      className="flex justify-center rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold transition hover:bg-violet-500"
                    >
                      View full details
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </main>
  );
}

export default Compare;
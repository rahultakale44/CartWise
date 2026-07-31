import { useEffect, useMemo, useState } from "react";
import {
  Filter,
  GitCompareArrows,
  PackageSearch,
  RefreshCw,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { Link } from "react-router-dom";

import ProductCard from "../components/products/ProductCard.jsx";
import { useCompare } from "../context/CompareContext.jsx";
import { getProducts } from "../services/productService.js";

const initialFilters = {
  search: "",
  category: "",
  brand: "",
  maximumPrice: "",
};

function Products() {
  const [products, setProducts] = useState([]);
  const [filters, setFilters] = useState(initialFilters);
  const [appliedFilters, setAppliedFilters] = useState(initialFilters);

  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  const { compareProducts } = useCompare();

  useEffect(() => {
    const controller = new AbortController();

    async function loadProducts() {
      try {
        setIsLoading(true);
        setError("");

        const data = await getProducts(
          {
            category: appliedFilters.category,
            brand: appliedFilters.brand,
            maximumPrice: appliedFilters.maximumPrice,
          },
          controller.signal,
        );

        setProducts(data);
      } catch (requestError) {
        if (requestError.name !== "AbortError") {
          setError(
            requestError.message ||
              "Something went wrong while loading products.",
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    loadProducts();

    return () => controller.abort();
  }, [
    appliedFilters.brand,
    appliedFilters.category,
    appliedFilters.maximumPrice,
  ]);

  const filteredProducts = useMemo(() => {
    const normalizedSearch = appliedFilters.search.trim().toLowerCase();

    if (!normalizedSearch) {
      return products;
    }

    return products.filter((product) => {
      const searchableContent = [
        product.name,
        product.brand,
        product.category,
        product.description,
      ]
        .join(" ")
        .toLowerCase();

      return searchableContent.includes(normalizedSearch);
    });
  }, [products, appliedFilters.search]);

  const categories = useMemo(() => {
    return [...new Set(products.map((product) => product.category))].sort();
  }, [products]);

  const brands = useMemo(() => {
    return [...new Set(products.map((product) => product.brand))].sort();
  }, [products]);

  function handleInputChange(event) {
    const { name, value } = event.target;

    setFilters((currentFilters) => ({
      ...currentFilters,
      [name]: value,
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    setAppliedFilters(filters);
  }

  function clearFilters() {
    setFilters(initialFilters);
    setAppliedFilters(initialFilters);
  }

  function reloadProducts() {
    setAppliedFilters((currentFilters) => ({
      ...currentFilters,
    }));
  }

  const hasActiveFilters = Object.values(appliedFilters).some(Boolean);

  return (
    <main className="min-h-screen bg-[#070b14] text-white">
      <header className="border-b border-white/10 bg-slate-950/60 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-8">
          <Link to="/" className="text-2xl font-bold tracking-tight">
            Cart<span className="text-violet-400">Wise</span>
          </Link>

          <nav className="hidden items-center gap-7 text-sm text-slate-300 md:flex">
            <Link to="/" className="transition hover:text-white">
              Home
            </Link>

            <Link
              to="/products"
              className="font-medium text-violet-300"
            >
              Products
            </Link>

            <Link
              to="/compare"
              className="relative flex items-center gap-2 font-medium transition hover:text-white"
            >
              <GitCompareArrows size={17} />
              Compare

              {compareProducts.length > 0 && (
                <span className="absolute -right-4 -top-3 flex h-5 min-w-5 items-center justify-center rounded-full bg-violet-600 px-1 text-xs font-semibold text-white">
                  {compareProducts.length}
                </span>
              )}
            </Link>

            <button
              type="button"
              className="rounded-xl border border-white/10 bg-white/5 px-5 py-2.5 font-medium transition hover:bg-white/10"
            >
              Sign in
            </button>
          </nav>
        </div>
      </header>

      <section className="border-b border-white/10 bg-gradient-to-b from-violet-600/10 to-transparent">
        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
          <div className="max-w-3xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-violet-400/10 px-4 py-2 text-sm text-violet-200">
              <PackageSearch size={17} />
              Intelligent product discovery
            </div>

            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
              Find products that match your needs
            </h1>

            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-400">
              Search by product, brand or category and narrow the results
              according to your budget.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="mt-10 rounded-3xl border border-white/10 bg-slate-950/60 p-5 backdrop-blur"
          >
            <div className="mb-5 flex items-center gap-2 text-sm font-semibold text-slate-300">
              <SlidersHorizontal size={18} />
              Search and filters
            </div>

            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
              <label className="relative md:col-span-2">
                <Search
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
                />

                <input
                  type="search"
                  name="search"
                  value={filters.search}
                  onChange={handleInputChange}
                  placeholder="Search laptops, phones, brands..."
                  className="h-12 w-full rounded-xl border border-white/10 bg-white/5 pl-11 pr-4 text-sm outline-none transition placeholder:text-slate-500 focus:border-violet-400/50"
                />
              </label>

              <select
                name="category"
                value={filters.category}
                onChange={handleInputChange}
                className="h-12 rounded-xl border border-white/10 bg-slate-900 px-4 text-sm outline-none transition focus:border-violet-400/50"
              >
                <option value="">All categories</option>

                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>

              <select
                name="brand"
                value={filters.brand}
                onChange={handleInputChange}
                className="h-12 rounded-xl border border-white/10 bg-slate-900 px-4 text-sm outline-none transition focus:border-violet-400/50"
              >
                <option value="">All brands</option>

                {brands.map((brand) => (
                  <option key={brand} value={brand}>
                    {brand}
                  </option>
                ))}
              </select>

              <input
                type="number"
                name="maximumPrice"
                min="0"
                step="1000"
                value={filters.maximumPrice}
                onChange={handleInputChange}
                placeholder="Maximum price"
                className="h-12 rounded-xl border border-white/10 bg-white/5 px-4 text-sm outline-none transition placeholder:text-slate-500 focus:border-violet-400/50"
              />
            </div>

            <div className="mt-5 flex flex-wrap gap-3">
              <button
                type="submit"
                className="flex items-center gap-2 rounded-xl bg-violet-600 px-6 py-3 text-sm font-semibold transition hover:bg-violet-500"
              >
                <Filter size={17} />
                Apply filters
              </button>

              <button
                type="button"
                onClick={clearFilters}
                disabled={!hasActiveFilters}
                className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-6 py-3 text-sm font-semibold transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <X size={17} />
                Clear
              </button>
            </div>
          </form>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-2xl font-semibold">Available products</p>

            {!isLoading && !error && (
              <p className="mt-1 text-sm text-slate-400">
                {filteredProducts.length} product
                {filteredProducts.length === 1 ? "" : "s"} found
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={reloadProducts}
            disabled={isLoading}
            className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-medium transition hover:bg-white/10 disabled:opacity-50"
          >
            <RefreshCw
              size={16}
              className={isLoading ? "animate-spin" : ""}
            />
            Refresh
          </button>
        </div>

        {isLoading && (
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {Array.from({ length: 6 }).map((_, index) => (
              <div
                key={index}
                className="overflow-hidden rounded-3xl border border-white/10 bg-white/[0.035]"
              >
                <div className="aspect-[4/3] animate-pulse bg-white/5" />

                <div className="space-y-4 p-6">
                  <div className="h-4 w-20 animate-pulse rounded bg-white/10" />
                  <div className="h-6 w-4/5 animate-pulse rounded bg-white/10" />
                  <div className="h-16 animate-pulse rounded bg-white/5" />
                  <div className="h-10 animate-pulse rounded bg-white/10" />
                </div>
              </div>
            ))}
          </div>
        )}

        {!isLoading && error && (
          <div className="rounded-3xl border border-rose-400/20 bg-rose-400/5 p-10 text-center">
            <p className="text-lg font-semibold text-rose-300">
              Products could not be loaded
            </p>

            <p className="mt-2 text-sm text-slate-400">{error}</p>

            <button
              type="button"
              onClick={reloadProducts}
              className="mt-6 rounded-xl bg-rose-500 px-5 py-3 text-sm font-semibold transition hover:bg-rose-400"
            >
              Try again
            </button>
          </div>
        )}

        {!isLoading && !error && filteredProducts.length === 0 && (
          <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-12 text-center">
            <PackageSearch
              size={48}
              className="mx-auto text-slate-600"
            />

            <h2 className="mt-5 text-xl font-semibold">
              No products found
            </h2>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-400">
              Try another search term, increase the maximum price or clear the
              selected filters.
            </p>

            <button
              type="button"
              onClick={clearFilters}
              className="mt-6 rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold transition hover:bg-violet-500"
            >
              Clear filters
            </button>
          </div>
        )}

        {!isLoading && !error && filteredProducts.length > 0 && (
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>

      {compareProducts.length > 0 && (
        <div className="fixed bottom-5 left-1/2 z-50 flex w-[calc(100%-2rem)] max-w-xl -translate-x-1/2 items-center justify-between gap-4 rounded-2xl border border-violet-400/20 bg-slate-950/95 px-5 py-4 shadow-2xl shadow-black/50 backdrop-blur-xl">
          <div>
            <p className="font-semibold">
              {compareProducts.length} of 2 products selected
            </p>

            <p className="mt-1 text-xs text-slate-400">
              Select two products and compare their details.
            </p>
          </div>

          <Link
            to="/compare"
            className="flex shrink-0 items-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold transition hover:bg-violet-500"
          >
            <GitCompareArrows size={17} />
            Compare now
          </Link>
        </div>
      )}
    </main>
  );
}

export default Products;
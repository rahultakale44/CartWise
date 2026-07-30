const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000";

export async function getProducts(filters = {}, signal) {
  const queryParams = new URLSearchParams();

  if (filters.category) {
    queryParams.set("category", filters.category);
  }

  if (filters.brand) {
    queryParams.set("brand", filters.brand);
  }

  if (filters.minimumPrice) {
    queryParams.set("minimum_price", filters.minimumPrice);
  }

  if (filters.maximumPrice) {
    queryParams.set("maximum_price", filters.maximumPrice);
  }

  queryParams.set("limit", "100");

  const queryString = queryParams.toString();

  const response = await fetch(
    `${API_BASE_URL}/api/products?${queryString}`,
    { signal },
  );

  if (!response.ok) {
    let message = "Unable to load products.";

    try {
      const errorData = await response.json();

      if (errorData.detail) {
        message = errorData.detail;
      }
    } catch {
      // Keep the default message when error response is not JSON.
    }

    throw new Error(message);
  }

  return response.json();
}
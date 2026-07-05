const BASE_URL = "https://demohotelsapi.pythonanywhere.com/hotels/";

// Fetch hotels with optional query params: location, search, min_price,
// max_price, min_rating, max_rating, order_by, limit, skip
export async function fetchHotels(params = {}) {
  const query = new URLSearchParams(
    Object.entries(params).filter(([, v]) => v !== "" && v !== undefined && v !== null)
  ).toString();

  const url = query ? `${BASE_URL}?${query}` : BASE_URL;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Failed to load hotels (${res.status})`);
  const json = await res.json();
  return json;
}

export async function fetchHotelById(id) {
  const json = await fetchHotels({ limit: 500 });
  const hotel = json.data.find((h) => String(h.id) === String(id));
  if (!hotel) throw new Error("Hotel not found");
  return hotel;
}

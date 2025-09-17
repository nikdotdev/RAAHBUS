const BASE_URL = "https://api.example.com"; // replace later

async function request(path, options = {}) {
  const res = await fetch(BASE_URL + path, {
    headers: { "Content-Type": "application/json", ...(options.headers || {}) },
    ...options,
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || "API error");
  }
  const contentType = res.headers.get("content-type") || "";
  return contentType.includes("application/json") ? res.json() : res.text();
}

export const AuthAPI = {
  login: async ({ email, password }) => {
    // dummy response
    await new Promise((r) => setTimeout(r, 400));
    return { token: "dummy-token", user: { email } };
  },
};

export const DriversAPI = {
  list: () => request("/drivers"),
  create: (data) =>
    request("/drivers", { method: "POST", body: JSON.stringify(data) }),
  update: (id, data) =>
    request(`/drivers/${id}`, { method: "PUT", body: JSON.stringify(data) }),
  remove: (id) => request(`/drivers/${id}`, { method: "DELETE" }),
};

export const BusesAPI = {
  list: () => request("/buses"),
  create: (data) =>
    request("/buses", { method: "POST", body: JSON.stringify(data) }),
  update: (id, data) =>
    request(`/buses/${id}`, { method: "PUT", body: JSON.stringify(data) }),
  remove: (id) => request(`/buses/${id}`, { method: "DELETE" }),
};

export const RoutesAPI = {
  list: () => request("/routes"),
  create: (data) =>
    request("/routes", { method: "POST", body: JSON.stringify(data) }),
  update: (id, data) =>
    request(`/routes/${id}`, { method: "PUT", body: JSON.stringify(data) }),
  remove: (id) => request(`/routes/${id}`, { method: "DELETE" }),
};

export const TrackingAPI = {
  active: () => request("/tracking/active"),
};

export const AnalyticsAPI = {
  summary: () => request("/analytics/summary"),
  demand: () => request("/analytics/demand"),
  crowd: () => request("/analytics/crowd"),
};

export const AlertsAPI = {
  list: () => request("/alerts"),
  create: (data) =>
    request("/alerts", { method: "POST", body: JSON.stringify(data) }),
};

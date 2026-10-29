export async function apiFetch(url, options = {}) {
    const token = localStorage.getItem("jwt");

    const headers = {
        ...options.headers,
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
    };

    const response = await fetch(url, {
        ...options,
        headers,
    });

    if (response.status === 401) {
        localStorage.removeItem("jwt");
        window.location.href = "/login";
        return;
    }

    return response;
}
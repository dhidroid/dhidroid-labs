export function getNewsletterApiEndpoint(): string | undefined {
  const endpoint = process.env.NEXT_PUBLIC_NEWSLETTER_API_URL?.trim();

  // If an explicit override is provided, validate and use it.
  if (endpoint) {
    if (process.env.NODE_ENV !== "development") {
      try {
        const url = new URL(endpoint);
        if (url.protocol !== "https:" || url.pathname === "/") return undefined;
      } catch {
        return undefined;
      }
    }
    return endpoint;
  }

  // Keep signup disabled until a provider endpoint is configured. A relative
  // route is not available in static exports and must be configured explicitly.
  return undefined;
}

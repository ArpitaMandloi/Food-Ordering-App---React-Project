export default async function handler(req, res) {
  try {
    const url = new URL(req.url, "https://localhost");
    const rawPath = req.query?.path ?? url.searchParams.get("path") ?? "";
    const targetPath = (Array.isArray(rawPath) ? rawPath.join("/") : rawPath).replace(
      /^\/+/,
      ""
    );

    if (!targetPath) {
      return res.status(400).json({ error: "Missing target API path" });
    }

    url.searchParams.delete("path");
    const query = url.searchParams.toString();
    const targetUrl = `https://www.swiggy.com/${targetPath}${
      query ? `?${query}` : ""
    }`;

    const upstream = await fetch(targetUrl, {
      method: "GET",
      headers: {
        Referer: "https://www.swiggy.com/",
        Origin: "https://www.swiggy.com",
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36",
        Accept: "application/json",
      },
    });

    const body = await upstream.text();
    res.status(upstream.status);
    res.setHeader(
      "Content-Type",
      upstream.headers.get("content-type") || "application/json; charset=utf-8"
    );
    return res.send(body);
  } catch (error) {
    return res.status(502).json({
      error: "Failed to reach Swiggy API",
      details: error?.message || "Unknown error",
    });
  }
}

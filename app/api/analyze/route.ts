import { NextRequest, NextResponse } from "next/server";
import { parseHtml } from "@/lib/parser";

export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  try {
    let body;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { error: "Invalid JSON body. Please provide a valid JSON payload." },
        { status: 400 }
      );
    }

    const { url } = body;

    if (!url || typeof url !== "string") {
      return NextResponse.json(
        { error: "URL is required and must be a string." },
        { status: 400 }
      );
    }

    // Basic URL validation and normalization
    let targetUrl: URL;
    try {
      targetUrl = new URL(url.trim());
      if (targetUrl.protocol !== "http:" && targetUrl.protocol !== "https:") {
        return NextResponse.json(
          { error: "Only http and https protocols are supported." },
          { status: 400 }
        );
      }
    } catch {
      return NextResponse.json(
        { error: "Invalid URL format. Please provide a valid URL (e.g., https://example.com)." },
        { status: 400 }
      );
    }

    // Set up request timeout
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10000); // 10 second timeout

    const startTime = performance.now();

    try {
      const response = await fetch(targetUrl.toString(), {
        signal: controller.signal,
        headers: {
          "User-Agent": "PagePulseAnalyzer/1.0 (Digital Heroes Project)",
          "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
        },
      });

      // We read the response body as text to parse the HTML and measure response time
      const htmlText = await response.text();
      const endTime = performance.now();
      clearTimeout(timeoutId);

      const responseTime = Math.round(endTime - startTime);

      // Validate Content-Type to make sure it's HTML
      const contentType = response.headers.get("content-type") || "";
      if (!contentType.includes("text/html") && !contentType.includes("application/xhtml+xml")) {
        return NextResponse.json(
          {
            error: `The URL did not return HTML content. Received Content-Type: "${contentType}".`,
            status: response.status,
            responseTime,
          },
          { status: 422 }
        );
      }

      // Parse HTML to extract SEO metrics
      const parsedData = parseHtml(htmlText);

      return NextResponse.json({
        status: response.status,
        responseTime,
        ...parsedData,
      });

    } catch (fetchError: unknown) {
      clearTimeout(timeoutId);

      const err = fetchError as Error;
      if (err.name === "AbortError") {
        return NextResponse.json(
          { error: "The request timed out. The target website took too long to respond." },
          { status: 504 }
        );
      }

      // Handle network errors like ENOTFOUND (host unreachable), connection refused, etc.
      return NextResponse.json(
        { error: `Network error: Could not reach the host. Please check the URL and try again. Details: ${err.message || ""}` },
        { status: 502 }
      );
    }

  } catch (error: unknown) {
    const err = error as Error;
    // Catch-all to make sure the API route never crashes
    return NextResponse.json(
      { error: `An unexpected internal server error occurred: ${err.message || "Unknown error"}` },
      { status: 500 }
    );
  }
}

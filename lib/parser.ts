import * as cheerio from "cheerio";

export interface PageMetadata {
  title: string;
  metaDescription: string;
  h1Count: number;
  missingAltCount: number;
  wordCount: number;
}

/**
 * Parses an HTML string and extracts metadata and SEO metrics.
 * 
 * @param html The HTML content of the page
 * @returns An object containing the extracted PageMetadata
 */
export function parseHtml(html: string): PageMetadata {
  const $ = cheerio.load(html);

  // 1. Extract Page Title
  let title = $("title").first().text().trim();
  
  // If title element is missing or empty, fall back to og:title
  if (!title) {
    title = $('meta[property="og:title"]').attr("content")?.trim() || "";
  }

  // 2. Extract Meta Description
  let metaDescription = $('meta[name="description"]').attr("content")?.trim() || "";
  if (!metaDescription) {
    metaDescription = $('meta[property="og:description"]').attr("content")?.trim() || "";
  }

  // 3. Count H1 Tags
  const h1Count = $("h1").length;

  // 4. Count Images Missing Alt Text
  // An image is missing alt text if the 'alt' attribute is not present.
  const missingAltCount = $("img:not([alt])").length;

  // 5. Approximate Visible Word Count
  // Create a clone or work on the root to remove non-visible components
  const clean$ = cheerio.load(html);
  
  // Remove non-visible elements
  clean$("script, style, noscript, iframe, svg, head, link, meta, select, option").remove();

  // Get text content from body, fallback to html if body is empty or not present
  let bodyText = clean$("body").text();
  if (!bodyText.trim()) {
    bodyText = clean$.text();
  }

  // Normalize spaces and split into words
  const words = bodyText
    .trim()
    .replace(/\s+/g, " ")
    .split(" ")
    .filter((word) => word.length > 0);

  const wordCount = words.length;

  return {
    title,
    metaDescription,
    h1Count,
    missingAltCount,
    wordCount,
  };
}

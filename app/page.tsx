"use client";

import { useState } from "react";
import { Card } from "@/components/Card";
import { MetricBadge } from "@/components/MetricBadge";
import { ErrorBanner } from "@/components/ErrorBanner";
import { LoadingSkeleton } from "@/components/LoadingSkeleton";

interface AnalysisResult {
  status: number;
  responseTime: number;
  title: string;
  metaDescription: string;
  h1Count: number;
  missingAltCount: number;
  wordCount: number;
}

export default function Home() {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<AnalysisResult | null>(null);

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url.trim()) return;

    setLoading(true);
    setError(null);
    setResult(null);

    let targetUrl = url.trim();
    if (!/^https?:\/\//i.test(targetUrl)) {
      targetUrl = `https://${targetUrl}`;
      setUrl(targetUrl);
    }

    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: targetUrl }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "An error occurred while analyzing the webpage.");
      }

      setResult(data);
    } catch (err: unknown) {
      const errorObj = err as Error;
      setError(errorObj.message || "Something went wrong. Please check the URL and try again.");
    } finally {
      setLoading(false);
    }
  };

  const loadQuickTest = (testUrl: string) => {
    setUrl(testUrl);
    setTimeout(() => {
      const form = document.getElementById("analyze-form") as HTMLFormElement;
      if (form) form.requestSubmit();
    }, 50);
  };

  const getStatusVariant = (status: number) => {
    if (status >= 200 && status < 300) return "success";
    if (status >= 300 && status < 400) return "warning";
    return "error";
  };

  const getResponseTimeVariant = (ms: number) => {
    if (ms < 400) return "success";
    if (ms < 1200) return "warning";
    return "error";
  };

  const getResponseTimeLabel = (ms: number) => {
    if (ms < 400) return "Fast";
    if (ms < 1200) return "Moderate";
    return "Slow";
  };

  const getH1Variant = (count: number) => {
    if (count === 1) return "success";
    if (count === 0) return "error";
    return "warning";
  };

  const getH1Label = (count: number) => {
    if (count === 1) return "Optimal";
    if (count === 0) return "Missing";
    return "Multiple";
  };

  return (
    <div className="flex flex-col min-h-screen text-slate-900 font-sans antialiased">

      {/* ── Header ─────────────────────────────────── */}
      <header className="w-full border-b border-slate-200 bg-white/80 backdrop-blur-sm sticky top-0 z-30">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-blue-600 flex items-center justify-center shadow-sm">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-3.5 h-3.5 text-white">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
              </svg>
            </div>
            <span className="font-bold text-base tracking-tight text-slate-900">Page Pulse</span>
          </div>
          <a
            href="https://digitalheroesco.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors duration-200 relative after:absolute after:bottom-0 after:left-0 after:w-0 hover:after:w-full after:h-px after:bg-slate-900 after:transition-all after:duration-300"
          >
            Digital Heroes
          </a>
        </div>
      </header>

      {/* ── Main ──────────────────────────────────── */}
      <main className="flex-1 w-full max-w-5xl mx-auto px-6 flex flex-col items-center">

        {/* Hero Section */}
        <section className="text-center w-full max-w-xl mx-auto pt-16 pb-12 md:pt-20 md:pb-14 space-y-4">
          <div className="animate-hero-badge inline-flex items-center gap-2 px-3 py-1 rounded-full border border-slate-200 bg-white text-xs font-semibold text-slate-500 shadow-sm mb-2">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse"></span>
            SEO &amp; Performance Analyzer
          </div>
          <h1 className="animate-hero-title text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 leading-tight">
            Instant Webpage Analysis
          </h1>
          <p className="animate-hero-subtitle text-base text-slate-500 leading-relaxed">
            Paste any URL to get a full diagnostic report — response time, SEO metadata, heading structure, accessibility, and word count.
          </p>
        </section>

        {/* Input Card */}
        <section className="w-full max-w-3xl mb-10 animate-hero-form">
          <div className="bg-white rounded-2xl border-2 border-slate-300 shadow-[0_8px_32px_rgba(37,99,235,0.12),0_2px_8px_rgba(15,23,42,0.08)] overflow-hidden">
            {/* Blue top accent stripe */}
            <div className="h-1 w-full bg-gradient-to-r from-blue-500 via-blue-600 to-blue-500"></div>
            <div className="p-7">
            <form id="analyze-form" onSubmit={handleAnalyze} className="space-y-5">
              <div className="flex flex-col sm:flex-row gap-3">
                {/* URL Input */}
                <div className="relative flex-1">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13.19 8.688a4.5 4.5 0 011.242 7.244l-4.5 4.5a4.5 4.5 0 01-6.364-6.364l1.757-1.757m13.35-.622l1.757-1.757a4.5 4.5 0 00-6.364-6.364l-4.5 4.5a4.5 4.5 0 001.242 7.244" />
                    </svg>
                  </div>
                  <input
                    id="url-input"
                    type="text"
                    required
                    placeholder="https://example.com"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    disabled={loading}
                    className="w-full pl-12 pr-4 py-4 bg-white border-2 border-slate-300 rounded-xl text-slate-900 placeholder-slate-500 text-sm font-semibold focus:outline-none focus:ring-4 focus:ring-blue-500/20 focus:border-blue-600 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                  />
                </div>

                {/* Analyze Button */}
                <button
                  type="submit"
                  disabled={loading || !url.trim()}
                  className="sm:w-44 py-4 px-6 rounded-xl bg-blue-700 hover:bg-blue-800 text-white font-extrabold text-sm tracking-widest uppercase shadow-md transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-blue-500/30 focus:ring-offset-2 active:scale-[0.97] disabled:opacity-40 disabled:pointer-events-none flex items-center justify-center gap-2 hover:-translate-y-[3px] hover:shadow-[0_12px_28px_rgba(29,78,216,0.40)] shrink-0"
                >
                  {loading ? (
                    <>
                      <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      <span>Analyzing…</span>
                    </>
                  ) : (
                    <>
                      <span>Analyze</span>
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-3.5 h-3.5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                      </svg>
                    </>
                  )}
                </button>
              </div>

              {/* Quick example pills */}
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <span className="text-xs text-slate-400 font-medium">Try:</span>
                {["https://example.com", "https://nextjs.org", "https://news.ycombinator.com"].map((testUrl) => (
                  <button
                    key={testUrl}
                    type="button"
                    onClick={() => loadQuickTest(testUrl)}
                    className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-slate-900 text-xs font-medium transition-all duration-200 border border-transparent hover:border-slate-200"
                  >
                    {testUrl.replace("https://", "")}
                  </button>
                ))}
              </div>
            </form>
            </div>
          </div>
        </section>

        {/* Error Banner */}
        {error && (
          <div className="w-full max-w-3xl mb-10">
            <ErrorBanner message={error} onClear={() => setError(null)} />
          </div>
        )}

        {/* Loading Skeleton */}
        {loading && (
          <div className="w-full max-w-5xl mb-12">
            <LoadingSkeleton />
          </div>
        )}

        {/* ── Results Section ─────────────────────────── */}
        {result && !loading && (
          <div className="w-full max-w-5xl mb-16 animate-fade-in-up">

            {/* Report Header */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
              <div className="space-y-1 min-w-0">
                <p className="text-[10px] font-bold text-blue-600 uppercase tracking-widest">Analysis Report</p>
                <h2 className="text-lg font-bold text-slate-900 break-all leading-snug">{url}</h2>
              </div>
              <button
                onClick={() => { setResult(null); setError(null); }}
                className="shrink-0 flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-slate-900 transition-colors duration-200 px-3 py-2 rounded-lg bg-white border border-slate-200 hover:bg-slate-50 shadow-sm hover:shadow-[0_2px_8px_rgba(15,23,42,0.06)] transition-all duration-200"
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-3.5 h-3.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99" />
                </svg>
                New analysis
              </button>
            </div>

            {/* ── 4 Metric Cards ───────────────────────── */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">

              {/* Response Time */}
              <Card hoverGlow>
                <div className="flex items-start justify-between mb-5">
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Response Time</p>
                  <div className="p-1.5 rounded-lg bg-blue-50">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 text-blue-600">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                </div>
                <p className="text-3xl font-extrabold text-slate-900 leading-none mb-1">
                  {result.responseTime}<span className="text-sm font-semibold text-slate-400 ml-1">ms</span>
                </p>
                <div className="mt-4">
                  <MetricBadge value={getResponseTimeLabel(result.responseTime)} variant={getResponseTimeVariant(result.responseTime)} />
                </div>
              </Card>

              {/* HTTP Status */}
              <Card hoverGlow>
                <div className="flex items-start justify-between mb-5">
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">HTTP Status</p>
                  <div className="p-1.5 rounded-lg bg-teal-50">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 text-teal-600">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                </div>
                <p className="text-3xl font-extrabold text-slate-900 leading-none mb-1">
                  {result.status}
                  {result.status === 200 && <span className="text-sm font-semibold text-slate-400 ml-1">OK</span>}
                </p>
                <div className="mt-4">
                  <MetricBadge
                    value={result.status >= 200 && result.status < 300 ? "Successful" : result.status >= 300 && result.status < 400 ? "Redirect" : "Error"}
                    variant={getStatusVariant(result.status)}
                  />
                </div>
              </Card>

              {/* H1 Count */}
              <Card hoverGlow>
                <div className="flex items-start justify-between mb-5">
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">H1 Headers</p>
                  <div className="p-1.5 rounded-lg bg-slate-100">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 text-slate-600">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 9h16.5m-16.5 6.75h16.5" />
                    </svg>
                  </div>
                </div>
                <p className="text-3xl font-extrabold text-slate-900 leading-none mb-1">
                  {result.h1Count}<span className="text-sm font-semibold text-slate-400 ml-1">{result.h1Count === 1 ? "tag" : "tags"}</span>
                </p>
                <div className="mt-4">
                  <MetricBadge value={getH1Label(result.h1Count)} variant={getH1Variant(result.h1Count)} />
                </div>
              </Card>

              {/* Word Count */}
              <Card hoverGlow>
                <div className="flex items-start justify-between mb-5">
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Visible Words</p>
                  <div className="p-1.5 rounded-lg bg-slate-100">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 text-slate-600">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
                    </svg>
                  </div>
                </div>
                <p className="text-3xl font-extrabold text-slate-900 leading-none mb-1">
                  {result.wordCount.toLocaleString()}<span className="text-sm font-semibold text-slate-400 ml-1">words</span>
                </p>
                <div className="mt-4">
                  <MetricBadge
                    value={result.wordCount >= 300 ? "Standard" : "Low Content"}
                    variant={result.wordCount >= 300 ? "success" : "warning"}
                  />
                </div>
              </Card>
            </div>

            {/* ── Metadata & Accessibility Row ─────────── */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">

              {/* Left: SEO Metadata */}
              <div className="lg:col-span-8">
                <Card className="h-full">
                  <div className="flex items-center gap-2 mb-6 pb-4 border-b border-slate-100">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 text-slate-400">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9.568 3H5.25A2.25 2.25 0 003 5.25v4.318c0 .597.237 1.17.659 1.591l9.581 9.581c.699.699 1.78.872 2.607.33a18.095 18.095 0 005.223-5.223c.542-.827.369-1.908-.33-2.607L11.16 3.66A2.25 2.25 0 009.568 3z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 6h.008v.008H6V6z" />
                    </svg>
                    <h3 className="text-sm font-bold text-slate-700">SEO Metadata</h3>
                  </div>

                  <div className="space-y-6">
                    {/* Page Title */}
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Page Title</label>
                        {result.title && (
                          <span className="text-[10px] text-slate-400 font-mono font-semibold">{result.title.length} chars</span>
                        )}
                      </div>
                      {result.title ? (
                        <div className="px-4 py-3 bg-slate-50 border border-slate-150 rounded-lg">
                          <p className="text-sm font-semibold text-slate-800 leading-snug break-words">{result.title}</p>
                        </div>
                      ) : (
                        <div className="px-4 py-3 bg-rose-50 border border-rose-200 rounded-lg flex items-center gap-2">
                          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4 text-rose-500 shrink-0">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
                          </svg>
                          <p className="text-xs font-semibold text-rose-700">Title tag is missing — critical for SEO indexing.</p>
                        </div>
                      )}
                    </div>

                    {/* Meta Description */}
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Meta Description</label>
                        {result.metaDescription && (
                          <span className="text-[10px] text-slate-400 font-mono font-semibold">{result.metaDescription.length} chars</span>
                        )}
                      </div>
                      {result.metaDescription ? (
                        <div className="px-4 py-3 bg-slate-50 border border-slate-150 rounded-lg">
                          <p className="text-sm text-slate-700 leading-relaxed break-words">{result.metaDescription}</p>
                        </div>
                      ) : (
                        <div className="px-4 py-3 bg-amber-50 border border-amber-200 rounded-lg flex items-center gap-2">
                          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4 text-amber-600 shrink-0">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
                          </svg>
                          <p className="text-xs font-semibold text-amber-800">Meta description is missing — search engines will generate their own snippets.</p>
                        </div>
                      )}
                    </div>
                  </div>
                </Card>
              </div>

              {/* Right: Accessibility */}
              <div className="lg:col-span-4">
                <Card className="h-full flex flex-col">
                  <div className="flex items-center gap-2 mb-6 pb-4 border-b border-slate-100">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 text-slate-400">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <h3 className="text-sm font-bold text-slate-700">Accessibility</h3>
                  </div>

                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">Images missing alt text</p>
                      <div className="flex items-baseline gap-1.5">
                        <span className="text-4xl font-extrabold text-slate-900">{result.missingAltCount}</span>
                        <span className="text-sm text-slate-500 font-medium">
                          {result.missingAltCount === 1 ? "image" : "images"}
                        </span>
                      </div>
                    </div>

                    <div className="mt-6">
                      {result.missingAltCount === 0 ? (
                        <div className="flex items-center gap-2.5 px-4 py-3 bg-emerald-50 border border-emerald-200 rounded-xl">
                          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4 text-emerald-600 shrink-0">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" />
                          </svg>
                          <p className="text-xs font-bold text-emerald-800">All images have alt text.</p>
                        </div>
                      ) : (
                        <div className="flex items-start gap-2.5 px-4 py-3 bg-amber-50 border border-amber-200 rounded-xl">
                          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4 text-amber-600 shrink-0 mt-0.5">
                            <path fillRule="evenodd" d="M8.485 2.495c.673-1.167 2.357-1.167 3.03 0l6.28 10.875c.673 1.167-.17 2.525-1.515 2.525H3.72c-1.345 0-2.188-1.358-1.515-2.525l6.28-10.875zM10 5a.75.75 0 01.75.75v3.5a.75.75 0 01-1.5 0v-3.5A.75.75 0 0110 5zm0 9a.75.75 0 100-1.5.75.75 0 000 1.5z" clipRule="evenodd" />
                          </svg>
                          <div>
                            <p className="text-xs font-bold text-amber-900 mb-0.5">Alt text missing</p>
                            <p className="text-[11px] text-amber-800 leading-snug">Add <code className="bg-amber-100 px-1 rounded text-amber-900 font-mono text-[10px]">alt</code> attributes to help screen-reader users.</p>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </Card>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* ── Footer ─────────────────────────────────── */}
      <footer className="w-full border-t border-slate-200 bg-white mt-auto">
        <div className="max-w-5xl mx-auto px-6 py-7 flex flex-col md:flex-row items-center justify-between gap-3">
          <span className="text-xs font-medium text-slate-400">&copy; {new Date().getFullYear()} Page Pulse.</span>

          {/* Footer marquee: "Built for" stays put; link slides in from right, pauses, slides left and loops */}
          <div className="flex items-center text-sm font-semibold text-slate-500 overflow-hidden">
            <span className="shrink-0 pr-1">Built for</span>
            <div className="relative overflow-hidden" style={{ width: "220px" }}>
              <a
                href="https://digitalheroesco.com"
                target="_blank"
                rel="noopener noreferrer"
                className="animate-footer-marquee whitespace-nowrap text-blue-700 font-bold hover:text-blue-900 transition-colors duration-200 underline-offset-2 decoration-blue-400 underline"
              >
                Digital Heroes Training Task
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

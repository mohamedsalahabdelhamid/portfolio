/**
 * CONFIG.TEMPLATE.JS – Template for Portfolio Configuration
 * 
 * Copy this file to 'config.js' and fill in your actual keys.
 * NEVER push 'config.js' to a public repository.
 */

window.PORTFOLIO_CONFIG = {
    // ── PROXY SETTINGS (Maximum Security) ────────────────
    USE_PROXY: false, // Set to true after setting up Cloudflare Worker
    PROXY_URL: "",    // Your Cloudflare Worker URL

    // ── Chatbot AI Keys ──────────────────────────────────
    // (Used only if USE_PROXY is false)
    GEMINI_API_KEY: "YOUR_GEMINI_KEY_HERE",
    GITHUB_TOKEN: "YOUR_GITHUB_TOKEN_HERE",
    OPENROUTER_KEY: "YOUR_OPENROUTER_KEY_HERE",

    // ── EmailJS (Feedback Form) ──────────────────────────
    EMAILJS_SERVICE_ID:  "YOUR_SERVICE_ID",
    EMAILJS_TEMPLATE_ID: "YOUR_TEMPLATE_ID",
    EMAILJS_PUBLIC_KEY:  "YOUR_PUBLIC_KEY"
};

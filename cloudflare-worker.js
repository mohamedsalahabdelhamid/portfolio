/**
 * CLOUDFLARE WORKER PROXY - MULTI-PROVIDER VERSION
 * Supports Gemini, GitHub Models, and OpenRouter.
 */

export default {
    async fetch(request, env) {
        const corsHeaders = {
            "Access-Control-Allow-Origin": "*", // Restrict to your domain in production
            "Access-Control-Allow-Methods": "POST, OPTIONS",
            "Access-Control-Allow-Headers": "Content-Type",
        };

        if (request.method === "OPTIONS") return new Response(null, { headers: corsHeaders });
        if (request.method !== "POST") return new Response("Method Not Allowed", { status: 405 });

        try {
            const body = await request.json();
            const { provider, model, history, prompt } = body;
            
            let apiUrl = "";
            let headers = { "Content-Type": "application/json" };
            let fetchBody = {};

            // 1. Gemini Configuration
            if (provider === "gemini") {
                const apiKey = env.GEMINI_API_KEY;
                apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;
                // Gemini expects { contents: [...] }
                fetchBody = { contents: history };
            } 
            
            // 2. GitHub Models Configuration
            else if (provider === "github") {
                const token = env.GITHUB_TOKEN;
                apiUrl = "https://models.inference.ai.azure.com/chat/completions";
                headers["Authorization"] = `Bearer ${token}`;
                // GitHub expects OpenAI-style format
                fetchBody = {
                    model: model,
                    messages: history,
                    temperature: 0.7,
                    max_tokens: 1000
                };
            }
            
            // 3. OpenRouter Configuration
            else if (provider === "openrouter") {
                const apiKey = env.OPENROUTER_KEY;
                apiUrl = "https://openrouter.ai/api/v1/chat/completions";
                headers["Authorization"] = `Bearer ${apiKey}`;
                headers["HTTP-Referer"] = "https://github.com/mohamedsalahabdelhamid/portfolio"; // Optional
                headers["X-Title"] = "Mohamed Salah Portfolio";
                fetchBody = {
                    model: model,
                    messages: history
                };
            }

            const response = await fetch(apiUrl, {
                method: "POST",
                headers: headers,
                body: JSON.stringify(fetchBody),
            });

            const data = await response.json();
            return new Response(JSON.stringify(data), {
                headers: { ...corsHeaders, "Content-Type": "application/json" },
            });

        } catch (err) {
            return new Response(JSON.stringify({ error: err.message }), {
                status: 500,
                headers: { ...corsHeaders, "Content-Type": "application/json" },
            });
        }
    },
};

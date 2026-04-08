export async function POST(req) {
  try {
    const { message } = await req.json();

    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.OPENROUTER_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "openai/gpt-3.5-turbo", // FREE model
        messages: [{ role: "user", content: message }],
      }),
    });

    const data = await response.json();

    const reply = data.choices?.[0]?.message?.content || "No response";

    return Response.json({ reply });

  } catch (error) {
    console.error("OpenRouter error:", error);
    return Response.json({ error: "AI failed" }, { status: 500 });
  }
}
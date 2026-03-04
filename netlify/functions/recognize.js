const { GoogleGenerativeAI } = require("@google/generative-ai");

const ALLOWED_MODELS = [
  "gemini-1.5-flash",
  "gemini-1.5-pro",
  "gemini-2.0-flash",
  "gemini-1.5-flash-8b",
];
const DEFAULT_MODEL = "gemini-1.5-flash";

const PROMPT = `Посмотри на изображение гриба и ответь строго в таком формате (на русском):

НАЗВАНИЕ: [русское и при необходимости латинское название]
ОПИСАНИЕ: [2–4 предложения: внешний вид, где растёт, отличительные признаки]
ТИП: [одно из: Съедобный | Условно-съедобный | Несъедобный | Ядовитый]

Если на изображении не гриб или не удаётся определить — напиши об этом и укажи ТИП: Неизвестно.`;

exports.handler = async (event, context) => {
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, body: JSON.stringify({ error: "Method Not Allowed" }) };
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return { statusCode: 500, body: JSON.stringify({ error: "GEMINI_API_KEY not configured" }) };
  }

  let body;
  try {
    body = JSON.parse(event.body || "{}");
  } catch {
    return { statusCode: 400, body: JSON.stringify({ error: "Invalid JSON" }) };
  }

  const { image: base64Image, mimeType = "image/jpeg", model: requestedModel } = body;
  if (!base64Image) {
    return { statusCode: 400, body: JSON.stringify({ error: "Missing image (base64)" }) };
  }

  const modelName = ALLOWED_MODELS.includes(requestedModel) ? requestedModel : DEFAULT_MODEL;

  try {
    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: modelName });

    const result = await model.generateContent([
      {
        inlineData: {
          mimeType,
          data: base64Image,
        },
      },
      PROMPT,
    ]);

    const response = result.response;
    const text = response.text?.() ?? "Не удалось получить ответ.";

    return {
      statusCode: 200,
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({ success: true, text }),
    };
  } catch (err) {
    console.error("Gemini error:", err);
    return {
      statusCode: 500,
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({ success: false, error: err.message || "Gemini API error" }),
    };
  }
};

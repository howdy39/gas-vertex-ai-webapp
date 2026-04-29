const VERTEX_AI_REGION = 'us-central1';
const GEMINI_MODEL = 'gemini-2.5-flash';

interface GeminiPart {
  text: string;
}

interface GeminiContent {
  role: 'user' | 'model';
  parts: GeminiPart[];
}

interface GeminiRequest {
  contents: GeminiContent[];
  generationConfig?: {
    temperature?: number;
    maxOutputTokens?: number;
  };
}

declare const VertexAI: {
  Endpoints: {
    generateContent: (
      payload: GeminiRequest,
      model: string,
    ) => {
      candidates?: { content: { parts: GeminiPart[] } }[];
    };
  };
};

export class GeminiService {
  static generate(prompt: string, projectId: string): string {
    const model = `projects/${projectId}/locations/${VERTEX_AI_REGION}/publishers/google/models/${GEMINI_MODEL}`;

    const payload: GeminiRequest = {
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
      generationConfig: {
        temperature: 0.1,
        maxOutputTokens: 2048,
      },
    };

    const response = VertexAI.Endpoints.generateContent(payload, model);
    return response?.candidates?.[0]?.content?.parts?.[0]?.text ?? 'No response generated.';
  }
}

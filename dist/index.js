/**
 * Name: gas-vertex-ai-webapp
 * Version: 1.0.0
 * Description: gas-vertex-ai-webapp project.
 * @see https://github.com/howdy39/gas-vertex-ai-webapp
 */

const VERTEX_AI_REGION = 'us-central1';
const GEMINI_MODEL = 'gemini-3-flash-preview';
class GeminiService {
    static generate(history, projectId) {
        const model = `projects/${projectId}/locations/${VERTEX_AI_REGION}/publishers/google/models/${GEMINI_MODEL}`;
        const payload = {
            contents: history.map((turn) => ({
                role: turn.role,
                parts: [{ text: turn.text }],
            })),
            generationConfig: {
                temperature: 0.1,
                maxOutputTokens: 2048,
            },
        };
        const response = VertexAI.Endpoints.generateContent(payload, model);
        return response?.candidates?.[0]?.content?.parts?.[0]?.text ?? 'No response generated.';
    }
}

function doGet() {
    return HtmlService.createHtmlOutputFromFile('page').setTitle('Vertex AI Chat');
}
function callGemini(history) {
    const projectId = PropertiesService.getScriptProperties().getProperty('GCP_PROJECT_ID');
    if (!projectId) {
        throw new Error('GCP_PROJECT_ID is not set in Script Properties');
    }
    return GeminiService.generate(history, projectId);
}

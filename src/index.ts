import { GeminiService } from './GeminiService';

// eslint-disable-next-line @typescript-eslint/no-unused-vars
function doGet() {
  return HtmlService.createHtmlOutputFromFile('page').setTitle('Vertex AI Chat');
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
function callGemini(prompt: string): string {
  const projectId = PropertiesService.getScriptProperties().getProperty('GCP_PROJECT_ID');
  if (!projectId) {
    throw new Error('GCP_PROJECT_ID is not set in Script Properties');
  }
  return GeminiService.generate(prompt, projectId);
}

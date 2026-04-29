import { GeminiService } from './GeminiService';

// eslint-disable-next-line @typescript-eslint/no-unused-vars
function generateContent() {
  const projectId = PropertiesService.getScriptProperties().getProperty('GCP_PROJECT_ID');
  if (!projectId) {
    throw new Error('GCP_PROJECT_ID is not set in Script Properties');
  }

  const prompt = 'What is Apps Script in one sentence?';
  const result = GeminiService.generate(prompt, projectId);
  console.log(result);
}

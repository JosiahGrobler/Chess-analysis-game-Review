// Runs the small AI language model (WebLLM) away from the page, so the app stays smooth.
import { WebWorkerMLCEngineHandler } from '../vendor/web-llm.js';
const handler = new WebWorkerMLCEngineHandler();
self.onmessage = (msg) => handler.onmessage(msg);

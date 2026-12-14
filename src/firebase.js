import { initializeApp } from "firebase/app";
import { initializeAppCheck, ReCaptchaEnterpriseProvider } from "firebase/app-check";
import { getAI, getGenerativeModel, GoogleAIBackend } from "firebase/ai";
// Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyAl9romsiUWt9cUGBfrAxp8jNmCW2nt1Ss",
    authDomain: "callsheet-ai-73d95.firebaseapp.com",
    projectId: "callsheet-ai-73d95",
    storageBucket: "callsheet-ai-73d95.firebasestorage.app",
    messagingSenderId: "480725036198",
    appId: "1:480725036198:web:4ee966e4f591f982af9867",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Enable App Check debug mode during local development
if (import.meta.env.DEV) {
    self.FIREBASE_APPCHECK_DEBUG_TOKEN = true;
}

// Initialize Firebase App Check
const appCheck = initializeAppCheck(app, {
    provider: new ReCaptchaEnterpriseProvider(import.meta.env.VITE_RECAPTCHA_ENTERPRISE_SITE_KEY),
    isTokenAutoRefreshEnabled: true,
});

// Initialize Firebase AI Logic
const ai = getAI(app, {
    backend: new GoogleAIBackend()
});

// Initialize Gemini model
const model = getGenerativeModel(ai, {
    model: "gemini-3.8-flash"
});

export { app, appCheck, ai, model };
export default app;
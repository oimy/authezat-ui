import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './app.tsx';
import './css/index.css';

async function enableMocking() {
    if (import.meta.env.DEV && import.meta.env.VITE_USE_MOCK === 'true') {
        const { worker } = await import('./main/mocks/apis.ts');

        return worker.start({
            onUnhandledRequest: 'bypass',
        });
    }
    return;
}

enableMocking().then(() => {
    createRoot(document.getElementById('root')!).render(
        <StrictMode>
            <App />
        </StrictMode>,
    );
});

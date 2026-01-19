import React from 'react';
import ReactDOM from 'react-dom/client';
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import App from './App';

const queryClient = new QueryClient()

async function mocking() {
    const { worker } = await import("./mock");

    await worker.start({
        // serviceWorker: {
        //     url: "/MatchCock/mockServiceWorker.js",
        // },
        onUnhandledRequest: "bypass",
    });
}
mocking();

ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
    <React.StrictMode>
        <QueryClientProvider client={queryClient}>
            <App />
        </QueryClientProvider>
    </React.StrictMode>
)
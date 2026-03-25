import ReactDOM from 'react-dom/client'
import {QueryClient, QueryClientProvider} from 'react-query';

import App from './App.tsx'
import {BrowserRouter} from "react-router-dom";


const queryClient = new QueryClient();

const root = ReactDOM.createRoot(
    document.getElementById('root') as HTMLElement
);

root.render(
    <BrowserRouter>
        <QueryClientProvider client={queryClient}>
            <App/>
        </QueryClientProvider>
    </BrowserRouter>
);

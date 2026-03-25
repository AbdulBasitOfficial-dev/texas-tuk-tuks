import {clearAccessToken, getAccessToken} from './accessToken';

const baseURL = import.meta.env.VITE_WOOCOMMERCE_URL as string;
const imageURL = import.meta.env.VITE_IMAGE_UPLOAD_URL as string;
const serverURL = import.meta.env.VITE_SERVER_BASE_URL as string;

export async function fetchExtra(
    input: string,
    init: RequestInit,
    image: boolean = false,
    server: boolean = false,
    useAuth: boolean = true,
) {
    if (useAuth) {
        if (server) {
            // @ts-expect-error This is needed to suppress TypeScript error because init.headers['Authorization'] is dynamically set based on different conditions.
            init.headers['Authorization'] = 'Bearer ' + getAccessToken()
        } else if (image) {
            // @ts-expect-error This is needed to suppress TypeScript error because init.headers['Authorization'] is dynamically set based on different conditions.
            init.headers['Authorization'] = 'Basic ' + btoa(import.meta.env.VITE_WORDPRESS_EMAIL + ':' + import.meta.env.VITE_WORDPRESS_IMAGE_UPLOAD_PASSWORD)
        } else {
            // @ts-expect-error This is needed to suppress TypeScript error because init.headers['Authorization'] is dynamically set based on different conditions.
            init.headers['Authorization'] = 'Basic ' + btoa(import.meta.env.VITE_WOOCOMMERCE_CONSUMER_KEY + ':' + import.meta.env.VITE_WOOCOMMERCE_CONSUMER_SECRET)
        }
    }
    const response = await fetch(`${server ? `${serverURL}` : (image ? `${imageURL}` : `${baseURL}`)}${input}`, init);

    switch (response.status) {
        case 200:
            return {
                status: response.status,
                headers: response.headers,
                response: response.json(),
            }
        case 201:
            return {
                status: response.status,
                response: response.json(),
            };
        case 401:
            clearAccessToken();
            window.location.href = '/login';
            throw await response.json();
        default:
            throw await response.json();
    }
}

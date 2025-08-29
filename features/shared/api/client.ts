import createClient, { type Middleware } from 'openapi-fetch';
import type { paths } from '~/features/shared/typedefs/api-schema';

const client = createClient<paths>({ baseUrl: useRuntimeConfig().public.apiBaseUrl });

const authMiddleware: Middleware = {
  onRequest: async ({ request }) => {
    const { token } = useAuthStore();
    if (token) {
      request.headers.set('Authorization', `Bearer ${token}`);
    }
  },
};

client.use(authMiddleware);

export { client };

export default defineNuxtRouteMiddleware(async () => {
  const { isAuthenticated } = useAuthStore();
  if (!isAuthenticated) return navigateTo(PAGE_URLS.LOGIN);
});

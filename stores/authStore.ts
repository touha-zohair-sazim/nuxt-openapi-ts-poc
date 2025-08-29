import { defineStore } from 'pinia';
import type { TUser } from '~/features/shared/typedefs/api';

export const useAuthStore = defineStore(
  'auth',
  () => {
    const token = ref<string | null>(null);
    const user = ref<TUser | null>(null);
    const isAuthenticated = computed(() => !!token.value && !!user.value);

    const setAuthData = (tokenData: string | null, userData: TUser | null) => {
      token.value = tokenData;
      user.value = userData;
    };

    return { user, token, isAuthenticated, setAuthData };
  },
  {
    persist: {
      pick: ['token', 'user'],
    },
  },
);

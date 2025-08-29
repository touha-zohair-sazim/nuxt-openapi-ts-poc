import type { LoginInput } from '~/features/auth/components/LoginForm/LoginForm.helpers';
import { client } from '../client';

const loginFn = async (input: LoginInput) => {
  const { data } = await client.POST('/api/v1/auth/sign-in', {
    body: { email: input.email, password: input.password },
  });
  if (!data?.accessToken || !data?.user) {
    throw new Error('Failed to login');
  }
  return {
    token: data.accessToken,
    user: data.user,
  };
};

export const useLoginMutation = () => {
  const loginMutation = useMutation({
    mutationFn: loginFn,
    onSuccess: (data) => {
      const { token } = data;
      const authStore = useAuthStore();
      authStore.setAuthData(token, data.user);
    },
  });
  return loginMutation;
};

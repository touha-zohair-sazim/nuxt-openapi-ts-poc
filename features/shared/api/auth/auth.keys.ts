export const authQueryKeys = {
  all: ['auth'],
  user: (token: Ref<string | null>) => [...authQueryKeys.all, 'user', token],
  merchant: () => [...authQueryKeys.all, 'merchant'],
};

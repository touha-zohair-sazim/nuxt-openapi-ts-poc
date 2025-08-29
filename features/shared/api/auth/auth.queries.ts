import { client } from '../client';
import { authQueryKeys } from './auth.keys';

const getUserProfile = async () => {
  const { data } = await client.GET('/api/v1/users/me');
  if (!data) {
    throw new Error('Failed to fetch user profile');
  }
  return data;
};

export const useUserProfileQuery = () => {
  return useQuery({
    queryKey: authQueryKeys.merchant(),
    queryFn: getUserProfile,
  });
};

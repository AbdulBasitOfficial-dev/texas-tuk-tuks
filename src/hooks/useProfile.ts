import {showError, useQueryFix} from '../../libs/libs-utils';
import {useQuery} from 'react-query';
import {getProfile} from '../features/auth/api/profile';

export const useProfile = () => {
    const { data, loading, error } = useQueryFix({
        query: useQuery({
            queryKey: ['profile'],
            queryFn: () => getProfile(),
            onError: showError,
        }),
        transform: (data) => data.user,
    });
    return { userProfile: data, loading, error };
};

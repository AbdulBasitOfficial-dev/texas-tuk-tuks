import {showError, useQueryFix} from '../../../../libs/libs-utils';
import {useQuery} from 'react-query';
import {getAllSubAdmins} from "../api/getAllSubAdmins.ts";

export default function useGetAllSubAdmins() {
    const { data, loading , refetch } = useQueryFix({
        query: useQuery({
            queryKey: 'sub-admins',
            queryFn: () => getAllSubAdmins(),
            onError: showError,
        }),
        transform: (data) => data.users,
    });

    return { users:data, loading, refetch };
}

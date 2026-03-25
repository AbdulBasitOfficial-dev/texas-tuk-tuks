import {useQuery} from 'react-query';
import {showError, useQueryFix} from '../../../../libs/libs-utils';
import {listAllTags} from "../api/listAllTags.ts";
import {transform} from "./transformers/tagsDataTransformer.ts";

export function useTagsData() {
    const { data, loading } = useQueryFix({
        query: useQuery({
            queryKey: 'tags',
            queryFn: () => listAllTags(),
            onError: showError,
        }),
        transform: (data) => data.map(item => transform(item)),
    });
    return { tags: data, loading };
}

import {useQuery} from 'react-query';
import {showError, useQueryFix} from '../../../../libs/libs-utils';
import {listAllCategories} from "../api/listAllCategories.ts";
import {transform} from "./transformers/categoriesDataTransformer.ts";

export function useCategoriesData() {
    const { data, loading } = useQueryFix({
        query: useQuery({
            queryKey: 'categories',
            queryFn: () => listAllCategories(),
            onError: showError,
        }),
        transform: (data) => data.map(item => transform(item)),
    });
    return { categories: data, loading };
}

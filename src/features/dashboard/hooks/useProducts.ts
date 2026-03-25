import {useQuery, useQueryClient} from 'react-query';
import {getAllProducts} from '../api/getAllProducts.ts';
import {showError} from '../../../../libs/libs-utils';
import {useEffect, useState} from "react";

export function useProducts(pageNumber: number, filterBySku: boolean, categoryId?:string, priceOption?:string) {
    const queryClient = useQueryClient();
    const convertedCategoryId = categoryId ? parseInt(categoryId) : undefined
    const [searchValue, setSearchValue] = useState('');
    const {data, isLoading, isFetching, refetch} = useQuery('products', () =>
        getAllProducts(pageNumber, filterBySku, searchValue, convertedCategoryId, priceOption), {
        enabled: false,
        onError: showError,
        refetchOnWindowFocus: false,
    });

    useEffect( () => {
        if (pageNumber) {
            queryClient.prefetchQuery('products', () => getAllProducts(pageNumber, filterBySku, searchValue, convertedCategoryId, priceOption));
        }
    }, [pageNumber, convertedCategoryId, priceOption]);

    function search() {
        queryClient.prefetchQuery('products')
    }

    return {data, loading: isLoading || isFetching, refetch, setSearchValue, search, searchValue};
}

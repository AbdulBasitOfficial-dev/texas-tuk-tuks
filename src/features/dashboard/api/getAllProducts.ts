import {fetchExtra} from "../../../../libs/libs-utils/fetchExtra.ts";

export async function getAllProducts(pageNumber: number , filterBySku: boolean, searchValue: string, categoryId?: number, priceOption?:string) {
    const response = await fetchExtra(
        `?page=${pageNumber}&per_page=10`+ (categoryId ? `&category=${categoryId}` : '')+ (priceOption ? `&orderby=price&order=${priceOption}` : '') + (searchValue ? (filterBySku ? `&sku=${searchValue}` : `&search=${searchValue}`) : ''),
        {
            method: 'GET',
            headers: {},
        }
    );
    const totalProductsHeader = response.headers?.get('X-Wp-Total');
    const totalProducts = totalProductsHeader ? parseInt(totalProductsHeader) : 0;
    return {data: await response.response, totalProducts};
}

import {fetchExtra} from "../../../../libs/libs-utils/fetchExtra.ts";
import {CategoriesDto} from "../hooks/transformers/categoriesDataTransformer.ts";

export async function listAllCategories(): Promise<CategoriesDto[]> {
    const response = await fetchExtra(
        `/categories`,
        {
            method: 'Get',
            headers: {
            },
        }
    );
    return response.response;
}

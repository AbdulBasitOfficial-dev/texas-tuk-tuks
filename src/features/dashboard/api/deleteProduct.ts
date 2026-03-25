import {fetchExtra} from "../../../../libs/libs-utils/fetchExtra.ts";

export async function deleteProduct(productId:number) {
    const response = await fetchExtra(
        `/${productId}?force=true`,
        {
            method: 'DELETE',
            headers: {
            },
        }
    );
    return response.response;
}

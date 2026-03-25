import {fetchExtra} from "../../../../libs/libs-utils/fetchExtra.ts";

export async function updateProduct(data: any) {
    const response = await fetchExtra(
        `/${data.id}`,
        {
            method: 'PUT',
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        }
    );
    return response.response;
}

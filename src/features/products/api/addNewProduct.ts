import {fetchExtra} from "../../../../libs/libs-utils/fetchExtra.ts";

export async function addNewProduct(data: any) {
    console.log(data)
    const response = await fetchExtra(
        ``,
        {
            method: 'POST',
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        }
    );
    return response.response;
}

import {fetchExtra} from "../../../../libs/libs-utils/fetchExtra.ts";

export async function addNewAttribute(data: any) {
    console.log(data)
    const response = await fetchExtra(
        `/attributes`,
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

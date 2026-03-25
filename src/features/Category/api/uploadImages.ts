import {fetchExtra} from "../../../../libs/libs-utils/fetchExtra.ts";

export async function uploadImages(formData: FormData) {
    const response = await fetchExtra(
        ``,
        {
            method: 'POST',
            headers: {
            },
            body: formData
        },
    true
    );
    return response.response;
}

import {fetchExtra} from "../../../../libs/libs-utils/fetchExtra.ts";

export async function deleteImage(imageId: number) {
    console.log(imageId)
    const response = await fetchExtra(
        `/${imageId}?force=1`,
        {
            method: 'DELETE',
            headers: {
            },
        },
    true
    );
    return response.status;
}

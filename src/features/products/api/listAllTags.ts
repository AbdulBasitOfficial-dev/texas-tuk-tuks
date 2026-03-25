import {fetchExtra} from "../../../../libs/libs-utils/fetchExtra.ts";
import {TagsDto} from "../hooks/transformers/tagsDataTransformer.ts";

export async function listAllTags(): Promise<TagsDto[]> {
    const response = await fetchExtra(
        `/tags?per_page=100`,
        {
            method: 'Get',
            headers: {
            },
        }
    );
    return response.response;
}

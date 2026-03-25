import {fetchExtra} from "../../../../libs/libs-utils/fetchExtra.ts";
import {AttributesDto} from "../hooks/transformers/attributesDataTransformer.ts";

export async function listAllAttributes(): Promise<AttributesDto[]>{
    const response = await fetchExtra(
        `/attributes`,
        {
            method: 'Get',
            headers: {
            },
        }
    );
    return response.response;
}

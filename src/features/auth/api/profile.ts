import {ProfileResponseType} from '../../../types';
import {fetchExtra} from "../../../../libs/libs-utils/fetchExtra.ts";

export async function getProfile(): Promise<ProfileResponseType> {
    const response = await fetchExtra(
        'users/profile',
        {
            method: 'GET',
            headers: {
                "Content-Type": "application/json"
            }
        },
        false,
        true
    )
    return response.response;
}

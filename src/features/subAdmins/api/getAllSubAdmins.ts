import {fetchExtra} from "../../../../libs/libs-utils/fetchExtra.ts";
import {UsersReturnType} from "../types";
export async function getAllSubAdmins(): Promise<UsersReturnType> {
    const response =  await fetchExtra(
        `users`,
        {
            method: 'GET',
            headers: {
                "Content-Type": "application/json"
            },
        },
        false,
        true
    )

    return response.response;
}

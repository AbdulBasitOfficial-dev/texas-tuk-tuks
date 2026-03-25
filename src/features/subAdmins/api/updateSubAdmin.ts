import {fetchExtra} from "../../../../libs/libs-utils/fetchExtra.ts";

export type CreateUserRequestDto = {
    uid:string;
  displayName: string;
  email: string;
  scopes: string[];
};

export async function updateSubAdmin(data: CreateUserRequestDto) {
  const response = await fetchExtra(
      `users/${data.uid}`,
      {
        method: 'PUT',
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
      },
      false,
      true
  )
  return response.response;
}

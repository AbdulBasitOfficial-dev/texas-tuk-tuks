import {fetchExtra} from "../../../../libs/libs-utils/fetchExtra.ts";

export type CreateUserRequestDto = {
  displayName: string;
  email: string;
  password: string;
  scopes: string[];
};

export async function signUp(data: CreateUserRequestDto) {
  const response = await fetchExtra(
      'users',
      {
        method: 'POST',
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

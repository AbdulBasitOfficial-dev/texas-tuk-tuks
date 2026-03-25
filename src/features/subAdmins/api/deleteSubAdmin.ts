import {fetchExtra} from "../../../../libs/libs-utils/fetchExtra.ts";

export async function deleteSubAdmin(id: string) {
  const response = await fetchExtra(
      `users/${id}`,
      {
        method: 'DELETE',
        headers: {
          "Content-Type": "application/json"
        }
      },
      false,
      true
  )
  return response.response;
}

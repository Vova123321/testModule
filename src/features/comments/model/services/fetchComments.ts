import { Comment } from "../types";

export async function fetchComments(postId: string): Promise<Comment[]> {
  const response = await fetch(`/api/posts/${postId}/comments`, {
    cache: "no-store",
  });

  if (!response.ok) throw new Error("Ошибка при загрузке комментариев");
  return response.json();
}

import useSWR from "swr";
import { fetchComments } from "../model/services/fetchComments";
import { Comment } from "../model/types";

export const useComments = (postId: string) => {
  const { data, error, isLoading, mutate } = useSWR<Comment[]>(
    postId ? [`comments`, postId] : null,
    () => fetchComments(postId)
  );

  return {
    comments: data ?? [],
    loading: isLoading,
    error,
    refresh: mutate,
  };
};

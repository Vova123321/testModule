"use client";

import React from "react";
import { Comment } from "../model/types";

interface CommentsListProps {
  comments: Comment[];
}

export function CommentsList({ comments }: CommentsListProps) {
  if (!comments.length) {
    return <p className="text-gray-500 text-sm">Нет комментариев</p>;
  }

  return (
    <ul className="flex flex-col gap-3">
      {comments.map(({ id, author, text, createdAt }) => (
        <li
          key={id}
          className="border border-gray-200 rounded-xl p-3 bg-white shadow-sm"
        >
          <div className="font-medium text-gray-900">{author}</div>
          <p className="text-gray-700 text-sm">{text}</p>
          <time
            dateTime={createdAt}
            className="text-xs text-gray-400 mt-1 block"
          >
            {new Date(createdAt).toLocaleString("ru-RU")}
          </time>
        </li>
      ))}
    </ul>
  );
}

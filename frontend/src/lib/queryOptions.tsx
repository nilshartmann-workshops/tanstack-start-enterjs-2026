import { queryOptions } from "@tanstack/react-query";

import { OfferSchema, PostSchema } from "#/types.ts";
import { createServerFn } from "@tanstack/react-start";
import { z } from "zod/v4";
import {
  createCompositeComponent,
  renderServerComponent,
} from "@tanstack/react-start/rsc";
import { PostDetailCard } from "#/components/PostDetailCard.tsx";

const BASE_URL = "http://localhost:7400";

export const getPostsQueryOptions = () =>
  queryOptions({
    queryKey: ["posts", "list"],
    async queryFn() {
      const res = await fetch(`${BASE_URL}/api/posts`);
      const body = await res.json();
      return PostSchema.array().parse(body);
    },
  });

type PostDetailSlots = { children?: React.ReactNode };

const getPostServerFn = createServerFn()
  .inputValidator(z.string())
  .handler(async ({ data }) => {
    const res = await fetch(`${BASE_URL}/api/posts/${data}?slow=0`);
    const body = await res.json();
    const post = PostSchema.parse(body);

    function PostCardShell({ children }: PostDetailSlots) {
      return <PostDetailCard post={post}>{children}</PostDetailCard>;
    }

    const postCard = await createCompositeComponent(PostCardShell);

    return { interested: post.interested, postCard };
  });

export const getPostQueryOptions = (postId: string) =>
  queryOptions({
    queryKey: ["posts", "detail", postId],
    async queryFn() {
      return getPostServerFn({ data: postId });
    },
    structuralSharing: false,
  });

export const getOffersByPostIdQueryOptions = (postId: string) =>
  queryOptions({
    queryKey: ["offers", "list", postId],
    async queryFn() {
      const res = await fetch(`${BASE_URL}/api/posts/${postId}/offers?slow=0`);
      const body = await res.json();
      return OfferSchema.array().parse(body);
    },
  });

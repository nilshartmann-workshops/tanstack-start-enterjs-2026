import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Suspense } from "react";

// import { OfferForm } from "#/components/OfferForm";
// import { OffersList } from "#/components/OffersList";
import { PostDetailCard } from "#/components/PostDetailCard";
import { PostDetailLoadingIndicator } from "#/components/PostDetailLoadingIndicator";
import { getPostQueryOptions } from "#/lib/queryOptions";
import { OfferForm } from "#/components/OfferForm.tsx";
import { OffersList } from "#/components/OffersList.tsx";
import { InterestedBox } from "#/components/InterestedBox.tsx";
import { CompositeComponent } from "@tanstack/react-start/rsc";

export const Route = createFileRoute("/posts/$postId")({
  component: PostDetailPage,
});

function PostDetailPage() {
  const { postId } = Route.useParams();

  return (
    <div
      className="page-wrapper-md"
      style={{ paddingTop: 40, paddingBottom: 40 }}
    >
      <Link to="/posts" className="back-link">
        ← Zurück zur Liste
      </Link>
      <Suspense fallback={<PostDetailLoadingIndicator />}>
        <PostDetail postId={postId} />
      </Suspense>
    </div>
  );
}

type PostDetailProps = {
  postId: string;
};

function PostDetail({ postId }: PostDetailProps) {
  const { data } = useSuspenseQuery(getPostQueryOptions(postId));

  return (
    <>
      <CompositeComponent src={data.postCard}>
        <InterestedBox postId={postId} interested={data.interested} />
      </CompositeComponent>

      <OfferForm postId={postId} />
      <OffersList postId={postId} />
    </>
  );
}

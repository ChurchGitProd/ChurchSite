/**
 * Shared TinaCMS GraphQL pagination helper.
 * TinaCMS connection queries default to `first: 50`, which truncates collections
 * once more than 50 documents exist. This helper iterates through all cursors
 * until `pageInfo.hasNextPage` is false.
 */
export async function fetchAllConnectionNodes<TNode = any>(
  fetcher: (variables: { first: number; after?: string }) => Promise<any>,
  connectionKey: string
): Promise<TNode[]> {
  const nodes: TNode[] = [];
  let after: string | undefined;
  let hasNextPage = true;
  let pageGuard = 0;

  while (hasNextPage && pageGuard < 50) {
    pageGuard++;
    const res = await fetcher({
      first: 100,
      ...(after ? { after } : {}),
    });
    const connection = res?.data?.[connectionKey];
    const edges = connection?.edges || [];

    for (const edge of edges) {
      if (edge?.node) {
        nodes.push(edge.node as TNode);
      }
    }

    const pageInfo = connection?.pageInfo;
    const nextCursor = pageInfo?.endCursor;
    if (pageInfo?.hasNextPage && nextCursor && nextCursor !== after) {
      after = nextCursor;
    } else {
      hasNextPage = false;
    }
  }

  return nodes;
}

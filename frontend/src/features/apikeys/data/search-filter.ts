interface APIKeySearchOptions {
  canViewUsers: boolean;
}

// Keep the search OR separate from project, status, type and owner constraints.
export function buildAPIKeySearchFilter(search: string | undefined, { canViewUsers }: APIKeySearchOptions) {
  const term = search?.trim();
  if (!term) return {};

  const or: Array<
    { nameContainsFold: string } | { hasUserWith: Array<{ nameContainsFold: string }> }
  > = [{ nameContainsFold: term }];

  if (canViewUsers) or.push({ hasUserWith: [{ nameContainsFold: term }] });

  return { or };
}

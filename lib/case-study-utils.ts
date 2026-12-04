/** Hide empty result lines in the UI. */
export function isVisibleCaseResult(result: string): boolean {
  return result.trim().length > 0;
}

export function visibleCaseResults(results: string[]): string[] {
  return results.filter(isVisibleCaseResult);
}

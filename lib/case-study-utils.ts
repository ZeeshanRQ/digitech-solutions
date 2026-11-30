/** Hide empty or owner placeholder result lines in the UI. */
export function isVisibleCaseResult(result: string): boolean {
  const t = result.trim();
  if (!t) return false;
  if (/\[add real metric\]/i.test(t)) return false;
  if (/^placeholder/i.test(t)) return false;
  return true;
}

export function visibleCaseResults(results: string[]): string[] {
  return results.filter(isVisibleCaseResult);
}
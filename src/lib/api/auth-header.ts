export function formatAuthHeader(token: string): string {
  return `Bearer ${token}`;
}

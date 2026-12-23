export type CollectionMode = "empty" | "single" | "multiple";

export function getCollectionMode(count: number): CollectionMode {
  if (count <= 0) {
    return "empty";
  }

  if (count === 1) {
    return "single";
  }

  return "multiple";
}

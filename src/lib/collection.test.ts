import { describe, expect, it } from "vitest";
import { getCollectionMode } from "./collection";

describe("getCollectionMode", () => {
  it("classifies empty, single, and multiple collections", () => {
    expect(getCollectionMode(0)).toBe("empty");
    expect(getCollectionMode(1)).toBe("single");
    expect(getCollectionMode(2)).toBe("multiple");
    expect(getCollectionMode(5)).toBe("multiple");
  });
});

import { InMemoryCache } from "@apollo/client/cache";
import { concatPagination } from "@apollo/client/utilities";
import { gql } from "graphql-tag";

describe("concatPagination", () => {
  const query = gql`
    query {
      letters
    }
  `;

  function createCache() {
    return new InMemoryCache({
      typePolicies: {
        Query: {
          fields: {
            letters: concatPagination<string>(),
          },
        },
      },
    });
  }

  it("concatenates incoming lists", () => {
    const cache = createCache();

    cache.writeQuery({ query, data: { letters: ["a", "b"] } });
    cache.writeQuery({ query, data: { letters: ["c"] } });

    expect(cache.readQuery({ query })).toEqual({
      letters: ["a", "b", "c"],
    });
  });

  it("keeps existing data when the incoming value is null", () => {
    const cache = createCache();

    cache.writeQuery({ query, data: { letters: ["a", "b"] } });

    expect(() =>
      cache.writeQuery({ query, data: { letters: null } })
    ).not.toThrow();

    expect(cache.readQuery({ query })).toEqual({ letters: ["a", "b"] });
  });

  it("does not throw when the incoming value is null and nothing is cached", () => {
    const cache = createCache();

    expect(() =>
      cache.writeQuery({ query, data: { letters: null } })
    ).not.toThrow();

    expect(cache.readQuery({ query })).toEqual({ letters: [] });
  });
});

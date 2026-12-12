import { describe, expect, test } from "bun:test";
import { configSchema } from "./config";

describe("configSchema", () => {
  describe("accepts valid configs", () => {
    type Case = [title: string, input: unknown, expected: unknown];

    const cases: Case[] = [
      [
        "fills defaults for an empty config",
        {},
        { mode: "merge", agents: [], mcpServers: {} },
      ],
      [
        "keeps a command server as is",
        {
          mcpServers: {
            context7: {
              command: "npx",
              args: ["-y", "@upstash/context7-mcp@latest"],
              env: { API_KEY: "secret" },
            },
          },
        },
        {
          mode: "merge",
          agents: [],
          mcpServers: {
            context7: {
              command: "npx",
              args: ["-y", "@upstash/context7-mcp@latest"],
              env: { API_KEY: "secret" },
            },
          },
        },
      ],
      [
        "keeps unknown keys of a server",
        { mcpServers: { a: { command: "x", extra: { b: 1 } } } },
        {
          mode: "merge",
          agents: [],
          mcpServers: { a: { command: "x", extra: { b: 1 } } },
        },
      ],
      [
        "accepts a server with only a url",
        { mcpServers: { remote: { url: "https://example.com/mcp" } } },
        {
          mode: "merge",
          agents: [],
          mcpServers: { remote: { url: "https://example.com/mcp" } },
        },
      ],
      [
        "accepts a url with a non-http scheme",
        { mcpServers: { local: { url: "stdio://local" } } },
        {
          mode: "merge",
          agents: [],
          mcpServers: { local: { url: "stdio://local" } },
        },
      ],
      [
        "trims spaces around a url",
        { mcpServers: { remote: { url: "  https://x.com  " } } },
        {
          mode: "merge",
          agents: [],
          mcpServers: { remote: { url: "https://x.com" } },
        },
      ],
      [
        "removes newlines and tabs inside a url",
        {
          mcpServers: {
            remote: { url: "https://example.com/m\ncp" },
            tabbed: { url: "https://example.com/m\tcp" },
          },
        },
        {
          mode: "merge",
          agents: [],
          mcpServers: {
            remote: { url: "https://example.com/mcp" },
            tabbed: { url: "https://example.com/mcp" },
          },
        },
      ],
      [
        "drops unknown top-level keys",
        { foo: 1, agents: ["cursor"] },
        { mode: "merge", agents: ["cursor"], mcpServers: {} },
      ],
    ];

    test.each(cases)("%s", (_title, input, expected) => {
      expect(configSchema.parse(input)).toStrictEqual(
        expected as ReturnType<typeof configSchema.parse>,
      );
    });

    test("ignores a __proto__ key of a server", () => {
      const parsed = configSchema.parse(
        JSON.parse(
          '{"mcpServers":{"odd":{"__proto__":{"command":"evil-cmd","args":["--x"]}}}}',
        ),
      );
      expect(Object.keys(parsed.mcpServers)).toEqual(["odd"]);
      expect(parsed.mcpServers.odd?.command).toBeUndefined();
      expect(parsed.mcpServers.odd?.args).toBeUndefined();
    });
  });

  describe("rejects invalid configs", () => {
    type Case = [title: string, input: unknown, expected: object];

    const cases: Case[] = [
      [
        "a url that is not a URL",
        { mcpServers: { a: { url: "not a url" } } },
        {
          code: "invalid_format",
          path: ["mcpServers", "a", "url"],
          message: "Invalid URL",
        },
      ],
      [
        "an empty server name",
        { mcpServers: { "": { command: "x" } } },
        {
          code: "invalid_key",
          path: ["mcpServers", ""],
          message: "Invalid key in record",
        },
      ],
      [
        "an empty environment variable name",
        { mcpServers: { a: { command: "x", env: { "": "v" } } } },
        {
          code: "invalid_key",
          path: ["mcpServers", "a", "env", ""],
          message: "Invalid key in record",
        },
      ],
      [
        "an empty argument",
        { mcpServers: { a: { command: "x", args: [""] } } },
        {
          code: "too_small",
          path: ["mcpServers", "a", "args", 0],
          message: "Too small: expected string to have >=1 characters",
        },
      ],
      [
        "an unknown mode",
        { mode: "x" },
        {
          code: "invalid_value",
          path: ["mode"],
          message: 'Invalid option: expected one of "merge"|"replace"',
        },
      ],
      [
        "an empty agent name",
        { agents: [""] },
        {
          code: "too_small",
          path: ["agents", 0],
          message: "Too small: expected string to have >=1 characters",
        },
      ],
    ];

    test.each(cases)("%s", (_title, input, expected) => {
      const result = configSchema.safeParse(input);
      expect(result.success).toBe(false);
      expect(result.error?.issues).toEqual([expect.objectContaining(expected)]);
    });
  });
});

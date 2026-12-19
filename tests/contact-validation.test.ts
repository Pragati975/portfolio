import { describe, expect, it } from "vitest";
import { contactSchema } from "../src/lib/contact-validation";

describe("contact form validation", () => {
  it("requires a name of at least two trimmed characters", () => {
    expect(contactSchema.safeParse({ name: "A", email: "hello@example.com", message: "Hello there, this is enough." }).success).toBe(false);
    expect(contactSchema.safeParse({ name: "Ana", email: "hello@example.com", message: "Hello there, this is enough." }).success).toBe(true);
  });

  it("requires a valid email address", () => {
    expect(contactSchema.safeParse({ name: "Ana", email: "not-an-email", message: "Hello there, this is enough." }).success).toBe(false);
    expect(contactSchema.safeParse({ name: "Ana", email: "hello@example.com", message: "Hello there, this is enough." }).success).toBe(true);
  });

  it("requires a message of at least ten trimmed characters", () => {
    expect(contactSchema.safeParse({ name: "Ana", email: "hello@example.com", message: "short" }).success).toBe(false);
    expect(contactSchema.safeParse({ name: "Ana", email: "hello@example.com", message: "This is long enough." }).success).toBe(true);
  });

  it("rejects overlong field values", () => {
    expect(contactSchema.safeParse({ name: "n".repeat(81), email: "hello@example.com", message: "This is long enough." }).success).toBe(false);
    const longEmail = contactSchema.safeParse({ name: "Ana", email: `${"a".repeat(249)}@ab.co`, message: "This is long enough." });
    expect(longEmail.error?.issues.some((issue) => issue.code === "too_big")).toBe(true);
    expect(contactSchema.safeParse({ name: "Ana", email: "hello@example.com", message: "m".repeat(2001) }).success).toBe(false);
  });
});
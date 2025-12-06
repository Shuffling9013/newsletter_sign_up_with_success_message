import { expect, test } from "bun:test";
import { validateEmail } from "../src/utils";

test("validate email", () => {
  const validEmails = [
    "test@example.com",
    "valid_email@gmail.com",
    "info@subdomain.example.co.uk",
    "user123@yahoo.com",
    "hello.world@example.org",
  ];

  const invalidEmails = [
    "",
    "invalid_email",
    "@example.com",
    "test@.com",
    "@invalid",
    "invalid_email@",
    "test@example",
    "test.example.com",
    "@example.co.uk",
    "invalid_email@example",
    "test@ example.com",
    "!@#$%^&*()",
    "test@example.com@example",
    "@example.com@example",
    "test.example",
    "invalid_email.example.com",
    "test@.example.com",
    "test@example.com.",
    "test@-example.com",
    "test@example..com",
  ];

  for (const it of validEmails) {
    const msg = `${it} is valid`;
    expect(validateEmail(it), msg).toEqual([true, ""]);
  }

  for (const it of invalidEmails) {
    const msg = `${it} is not valid`;
    expect(validateEmail(it), msg).toEqual([false, "Valid email required"]);
  }
});

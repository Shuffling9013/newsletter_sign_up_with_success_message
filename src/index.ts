import { getTemplate } from "./utils";

const main = document.body.getElementsByTagName("main")[0];

main?.append(
  getTemplate("newsletter_signup_card", { email: "email_input" }),
  getTemplate("confirmation_toast", { email: "email_display" }),
);

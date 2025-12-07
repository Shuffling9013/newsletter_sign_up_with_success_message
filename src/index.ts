import { getElement, renderTemplate, validateEmail } from "./utils";

const main = document.body.getElementsByTagName("main")[0];

main?.append(
  renderTemplate("newsletterSignupCard", {
    id: "card",
    email: "emailInput",
    emailTooltip: "emailTooltip",
    form: "form",
  }),
  renderTemplate("confirmationToast", {
    id: "toast",
    email: "confirmedEmail",
    button: "dismissButton",
  }),
);

const card = getElement("card");
const form = getElement("form", HTMLFormElement);
const emailTooltip = getElement("emailTooltip");
const emailInput = getElement("emailInput", HTMLInputElement);

const toast = getElement("toast");
const confirmedEmail = getElement("confirmedEmail");
const dismissButton = getElement("dismissButton");

card.ariaHidden = "false";
toast.ariaHidden = "true";

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const emailAddress = emailInput.value;
  const [isValid, message] = validateEmail(emailAddress);

  if (isValid) {
    card.ariaHidden = "true";
    toast.ariaHidden = "false";
    emailInput.value = "";
    emailTooltip.textContent = "";
    emailTooltip.ariaHidden = "true";
    confirmedEmail.textContent = emailAddress;
  } else {
    emailTooltip.textContent = message;
    emailTooltip.ariaHidden = "false";

    /* restart tooltip animation */
    emailTooltip.style.animationName = "null";
    setTimeout(() => (emailTooltip.style.animationName = ""));
  }
});

dismissButton.addEventListener("click", () => {
  card.ariaHidden = "false";
  toast.ariaHidden = "true";
});

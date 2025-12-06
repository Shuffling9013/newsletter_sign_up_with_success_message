function renderTemplate(id: string, placeholders: Record<string, string> = {}) {
  const element = document.getElementById(id);

  if ("TEMPLATE" !== element?.tagName) {
    throw Error(`<template id="${id}"> not found`);
  }

  for (const [key, value] of Object.entries(placeholders)) {
    element.innerHTML = element.innerHTML.replaceAll(`{{${key}}}`, value);
  }

  return document.importNode((element as HTMLTemplateElement).content, true);
}

function getElement<T extends typeof HTMLElement>(
  id: string,
  ElementClass?: T,
) {
  const element = document.getElementById(id);

  if (null === element) {
    throw Error(`Element with id="${id}" not found`);
  }

  if (ElementClass && !(element instanceof ElementClass)) {
    throw Error(`Element with id="${id}" is not a ${ElementClass.name}`);
  }

  return element as InstanceType<T>;
}

function validateEmail(address: string) {
  const regex =
    /^[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/;

  return regex.test(address)
    ? ([true, ""] as const)
    : ([false, "Valid email required"] as const);
}

export { getElement, renderTemplate, validateEmail };

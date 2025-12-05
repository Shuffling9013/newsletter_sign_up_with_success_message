function getTemplate(id: string, placeholders: Record<string, string> = {}) {
  const element = document.getElementById(id);

  if ("TEMPLATE" !== element?.tagName) {
    throw Error(`<template id="${id}"> not found`);
  }

  for (const [key, value] of Object.entries(placeholders)) {
    element.innerHTML = element.innerHTML.replaceAll(`{{${key}}}`, value);
  }

  return document.importNode((element as HTMLTemplateElement).content, true);
}

export { getTemplate };

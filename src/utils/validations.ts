export const isBase64 = (base64: string): boolean => {
  if (!base64) {
    return false;
  }

  return base64.includes("data:image") && base64.includes("base64");
};

export const isValidExternalHttpsLink = (url: string): boolean => {
  try {
    const link = new URL(url);
    return link.protocol === "https:" && link.origin !== window.location.origin;
  } catch {
    return false; // Invalid URL
  }
};

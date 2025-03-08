export const isBase64 = (base64: string): boolean => {
  if (!base64) {
    return false;
  }

  return base64.includes("data:image") && base64.includes("base64");
};

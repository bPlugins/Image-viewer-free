// Same link types render.php lets through. Checked here too, because the
// attributes can be typed into a page as raw HTML and never reach PHP.
export const safeLink = (link) => {
  if (typeof link !== "string" || !link) return undefined;
  try {
    const { protocol } = new URL(link, window.location.href);
    return ["http:", "https:", "mailto:", "tel:", "sms:"].includes(protocol) ? link : undefined;
  } catch (err) {
    return undefined;
  }
};

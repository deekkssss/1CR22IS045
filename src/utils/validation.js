export const validateUrl = (url) => {
  try {
    new URL(url);
    return { isValid: true, error: "" };
  } catch {
    return { isValid: false, error: "Please enter a valid URL" };
  }
};

export const validateValidity = (minutes) => {
  if (!minutes) return { isValid: true, error: "" };

  const num = Number(minutes);
  if (isNaN(num) || num <= 0) {
    return { isValid: false, error: "Validity must be a positive number" };
  }

  return { isValid: true, error: "" };
};

export const validateShortcode = (shortcode) => {
  if (!shortcode) return { isValid: true, error: "" };

  const regex = /^[a-zA-Z0-9-]{1,20}$/;
  if (!regex.test(shortcode)) {
    return {
      isValid: false,
      error:
        "Shortcode can only contain letters, numbers, and hyphens (max 20 characters)",
    };
  }

  return { isValid: true, error: "" };
};

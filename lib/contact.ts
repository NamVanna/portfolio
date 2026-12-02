/** Shared contact-form validation used by both the client form and the API route. */
export interface ContactInput {
  name: string;
  email: string;
  message: string;
}

export type ContactErrors = Partial<Record<keyof ContactInput, string>>;

export const CONTACT_LIMITS = {
  nameMax: 80,
  emailMax: 254,
  messageMin: 10,
  messageMax: 3000,
} as const;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function normalizeContact(input: Partial<Record<keyof ContactInput, unknown>>): ContactInput {
  const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");
  return { name: str(input.name), email: str(input.email), message: str(input.message) };
}

export function validateContact({ name, email, message }: ContactInput): ContactErrors {
  const errors: ContactErrors = {};

  if (!name) errors.name = "Please enter your name.";
  else if (name.length > CONTACT_LIMITS.nameMax)
    errors.name = `Name must be ${CONTACT_LIMITS.nameMax} characters or fewer.`;

  if (!email) errors.email = "Please enter your email address.";
  else if (email.length > CONTACT_LIMITS.emailMax || !EMAIL_PATTERN.test(email))
    errors.email = "Please enter a valid email address.";

  if (!message) errors.message = "Please write a message.";
  else if (message.length < CONTACT_LIMITS.messageMin)
    errors.message = `Message should be at least ${CONTACT_LIMITS.messageMin} characters.`;
  else if (message.length > CONTACT_LIMITS.messageMax)
    errors.message = `Message must be ${CONTACT_LIMITS.messageMax} characters or fewer.`;

  return errors;
}

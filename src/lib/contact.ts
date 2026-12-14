export type ContactPayload = {
  name: string;
  email: string;
  subject: string;
  message: string;
  company?: string;
};

export type ContactField = "name" | "email" | "subject" | "message";

export type ContactFieldErrors = Partial<Record<ContactField, string>>;

export type ContactResponse = {
  ok: boolean;
  configured?: boolean;
  message?: string;
  errors?: ContactFieldErrors;
};

const limits: Record<ContactField, number> = {
  name: 80,
  email: 120,
  subject: 140,
  message: 5000,
};

export function validateContact(input: Partial<ContactPayload>): ContactFieldErrors {
  const errors: ContactFieldErrors = {};
  const name = input.name?.trim() ?? "";
  const email = input.email?.trim() ?? "";
  const subject = input.subject?.trim() ?? "";
  const message = input.message?.trim() ?? "";

  if (name.length < 2) {
    errors.name = "Please enter your name.";
  } else if (name.length > limits.name) {
    errors.name = "Name is too long.";
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "Enter a valid email address.";
  } else if (email.length > limits.email) {
    errors.email = "Email is too long.";
  }

  if (subject.length < 3) {
    errors.subject = "Please add a subject of at least 3 characters.";
  } else if (subject.length > limits.subject) {
    errors.subject = "Subject is too long.";
  }

  if (message.length < 10) {
    errors.message = "Please write a message of at least 10 characters.";
  } else if (message.length > limits.message) {
    errors.message = "Message is too long.";
  }

  return errors;
}

export function hasContactErrors(errors: ContactFieldErrors): boolean {
  return Object.values(errors).some(Boolean);
}

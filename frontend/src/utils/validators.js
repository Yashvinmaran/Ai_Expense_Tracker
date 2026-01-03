export const emailRule = {
  required: "Email required",
  pattern: {
    value: /^\S+@\S+$/i,
    message: "Invalid email",
  },
};

import type { User } from "../types/User";

export type InvalidUserFields = {
  username: boolean;
  email: boolean;
  "address.street": boolean;
  "address.suite": boolean;
  "address.city": boolean;
};

export const validateUserFields = (user: User): InvalidUserFields => {
  const isEmpty = (val: string | undefined | null) =>
    !val || val.trim().length === 0;

  return {
    username: isEmpty(user.username),
    email: isEmpty(user.email),
    "address.street": isEmpty(user.address?.street),
    "address.suite": isEmpty(user.address?.suite),
    "address.city": isEmpty(user.address?.city),
  };
};

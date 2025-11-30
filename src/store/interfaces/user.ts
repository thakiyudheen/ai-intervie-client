export interface IUser {
  _id: string;
  firstName: string;
  lastName: string;
  email: string;
}

export type TLoginUserForm = Pick<IUser, "email"> & { password: string };

export type TSignUpUserForm = Pick<
  IUser,
  "email" | "firstName" | "lastName"
> & { password: string; confirmPassword: string };

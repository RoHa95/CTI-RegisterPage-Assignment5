import * as yup from "yup";

export const registerSchema = yup.object({
  fullName: yup
    .string()
    .required("Fullname is required")
    .min(3, "fullname must be at least 3 charachters."),
  email: yup
    .string()
    .required("email is required")
    .email("please enter a valid email"),
  password: yup
    .string()
    .required("Password is required")
    .min(8, "Password must be at least 8 charachters.")
    .matches(/\d/, "password must have at least 1 number"),
  confirmPassword: yup
    .string()
    .required("Confirm password is required")
    .oneOf([yup.ref("password")], "Password dont match"),
  acceptruls: yup.boolean().oneOf([true], "You must accept our Ruls."),
});

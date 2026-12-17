import * as Yup from 'yup';

export const RegistrationSchema = Yup.object().shape({
    name: Yup.string()
    .required("Name is required"),

    email: Yup.string()
    .email()
    .matches(/^\w+@[a-zA-Z_]+?\.[a-zA-Z]{2,3}$/, "Enter an email in the format test@gmail.com")
    .required("Email is required"),

    password: Yup.string()
    .matches(/^(?=.*[a-zA-Z]{6})(?=.*\d)[a-zA-Z\d]{7}$/, "Password must contain 6 English letters and one number")
    .required("Password is required"),
});
import * as Yup from 'yup';

export const RegistrationSchema = Yup.object().shape({
    name: Yup.string()
    .required("Ім'я обов'язкове"),

    email: Yup.string()
    .email()
    .matches(/^\w+@[a-zA-Z_]+?\.[a-zA-Z]{2,3}$/, "Введіть email у форматі test@gmail.com")
    .required("Електронна пошта обов'язкова"),

    password: Yup.string()
    .matches(/^(?=.*[a-zA-Z]{6})(?=.*\d)[a-zA-Z\d]{7}$/, 'Пароль повинен мати 6 літер англійською та одну цифру')
    .required("Пароль обов'язковий"),
});
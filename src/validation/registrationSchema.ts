import * as Yup from 'yup';

export const RegistrationSchema = Yup.object().shape({
    name: Yup.string()
    .required(),

    email: Yup.string()
    .email()
    .matches(/^\w+@[a-zA-Z_]+?\.[a-zA-Z]{2,3}$/, 'Невалідний email')
    .required(),

    password: Yup.string()
    .matches(/^(?=.*[a-zA-Z]{6})(?=.*\d)[a-zA-Z\d]{7}$/, 'Пароль повинен мати 6 літер англійською та одну цифру')
    .required(),
});
import * as Yup from 'yup';

export const EditWordSchema = Yup.object().shape({

    ua: Yup.string()
    .matches(/^(?![A-Za-z])[А-ЯІЄЇҐґа-яієїʼ\s]+$/u, 'Невалідне значення')
    .required("Поле обов'язкове"),

    en: Yup.string()
    .matches(/\b[A-Za-z'-]+(?:\s+[A-Za-z'-]+)*\b/, 'Невалідне значення')
    .required("Поле обов'язкове"),
});
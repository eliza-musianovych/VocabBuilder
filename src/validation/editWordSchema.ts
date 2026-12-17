import * as Yup from 'yup';

export const EditWordSchema = Yup.object().shape({

    ua: Yup.string()
    .matches(/^(?![A-Za-z])[А-ЯІЄЇҐґа-яієїʼ\s]+$/u, "Invalid value")
    .required("This field is required"),

    en: Yup.string()
    .matches(/\b[A-Za-z'-]+(?:\s+[A-Za-z'-]+)*\b/, "Invalid value")
    .required("This field is required"),
});
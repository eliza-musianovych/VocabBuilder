import * as Yup from 'yup';

export const AddWordSchema = Yup.object().shape({
    category: Yup.string()
    .oneOf(['verb', 'participle', 'noun', 'adjective', 'pronoun', 'numerals', 'adverb', 'preposition', 'conjunction', 'phrasal verb', 'functional phrase'])
    .required("Поле обов'язкове"),

    isIrregular: Yup.boolean(),

    ua: Yup.string()
    .matches(/^(?![A-Za-z])[А-ЯІЄЇҐґа-яієїʼ\s]+$/u, 'Невалідне значення')
    .required("Поле обов'язкове"),

    en: Yup.string()
    .matches(/\b[A-Za-z'-]+(?:\s+[A-Za-z'-]+)*\b/, 'Невалідне значення')
    .required("Поле обов'язкове"),
});
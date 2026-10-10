import { 
    Formik, 
    Form,
    Field,
    ErrorMessage,
    type FormikHelpers
} from 'formik'
import axios from 'axios';
import toast from 'react-hot-toast';
import css from './EditForm.module.css'
import { useId } from 'react'
import type { OwnWord } from '../../types/wordTypes';
import { EditWordSchema } from '../../validation/editWordSchema';
import { useUi } from '../../Ui/useUi';
import { editWord } from '../../services/wordServices';
import { useQueryClient } from '@tanstack/react-query';

type EditFormProps = {
    word: OwnWord;
};

type EditInitialTypes = {
    ua: string,
    en: string,
}

export default function EditForm ({ word }: EditFormProps) {
    const { closeEditWord } = useUi();
    const fieldId = useId();

    const queryClient = useQueryClient();

    const initialEditWord: EditInitialTypes = {
        ua: word.ua,
        en: word.en,
    };

     const handleEditWord = async (
            values: EditInitialTypes,
            actions: FormikHelpers<EditInitialTypes>
        ) => {
            try {
            const payload = {
              ...values,
              category: word.category,
              isIrregular: word.isIrregular,
            };

            await editWord(word._id, payload);

            queryClient.invalidateQueries({
                queryKey: ['words']
            });

            closeEditWord();
            actions.resetForm();
            } catch (error: unknown) {
                if (axios.isAxiosError(error)) {
                const status = error.response?.status;

                switch (status) {
                  case 400:
                    toast.error('Будь ласка, перевірте введені дані.');
                    break;
                  case 401:
                    toast.error('Таке слово існує');
                    break;
                  case 404:
                    toast.error('Послугу не знайдено');
                    break;
                  case 500:
                    toast.error('Сталася помилка на сервері. Спробуйте пізніше.');
                    break;
                  default:
                    toast.error('Щось пішло не так. Спробуйте ще раз.');
                }
              } else {
                toast.error('Невідома помилка.');
              }
            } finally {
                actions.setSubmitting(false);
            }
        };

        const handleCancel = (
            actions: FormikHelpers<EditInitialTypes>
        ) => {
            closeEditWord();
            actions.resetForm();
        };

    return (
        <Formik
        initialValues={initialEditWord}
        validationSchema={EditWordSchema}
        onSubmit={handleEditWord}
        >
            {(actions) => (
                <Form>
                <fieldset className={css.fieldset}>
                    <div className={css.fieldContainer}>
                        <label
                        className={css.label}
                        htmlFor={`${fieldId}-ua`}
                        >
                            <svg
                            className={css.icon}
                            width={28}
                            height={28}
                            >
                                <use href='/sprite.svg#icon-ukraine' />
                            </svg>
                            Ukrainian
                        </label>
                        <Field
                        className={css.flield}
                        type='text'
                        name='ua'
                        id={`${fieldId}-ua`}
                        />
                        <ErrorMessage
                        className={css.error}
                        name='ua'
                        />
                    </div>
                    <div className={css.fieldContainer}>
                        <label
                        className={css.label}
                        htmlFor={`${fieldId}-en`}
                        >
                            <svg
                            className={css.icon}
                            width={28}
                            height={28}
                            >
                                <use href='/sprite.svg#icon-united-kingdom' />
                            </svg>
                            English
                        </label>
                        <Field
                        className={css.flield}
                        type='text'
                        name='en'
                        id={`${fieldId}-en`}
                        />
                        <ErrorMessage
                        className={css.error}
                        name='en'
                        />
                    </div>
                </fieldset>

                <div className={css.btnContainer}>
                    <button
                    type="submit"
                    className={css.submitbtn}
                    >
                        Save
                    </button>

                    <button
                    type='button'
                    className={css.cancelbtn}
                    onClick={() => handleCancel(actions)}
                    >
                        Cancel
                    </button>
                </div>
            </Form>
        )}
        </Formik>
    )
}
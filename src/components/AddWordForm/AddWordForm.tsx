import css from './AddWordForm.module.css'

import { 
    Formik, 
    Form, 
    Field,
    ErrorMessage,
    type FormikHelpers 
} from 'formik'
import axios from 'axios';
import { useId } from 'react';
import toast from 'react-hot-toast';
import type { WordRequest } from '../../types/wordTypes';
import { createWord } from '../../services/wordServices';
import { useUi } from '../../Ui/useUi';
import { AddWordSchema } from '../../validation/addWordSchema';
import SelectComponent from '../SelectComponent/SelectComponent'
import { useQueryClient } from '@tanstack/react-query';
import Ukraine from '../Ukraine/Ukraine';
import English from '../English/English';
import ErrorText from '../ErrorText/ErrorText';

export default function AddWordForm () {
    const fieldId = useId();
    const { closeAddWord } = useUi();
    const queryClient = useQueryClient();

    const initialAddWord: WordRequest = {
        category: 'verb',
        isIrregular: false,
        ua: '',
        en: '',
    };

        const capitalizeFirst = (value: string) =>
  value.charAt(0).toUpperCase() + value.slice(1);


     const handleAddWord = async (
            values: WordRequest,
            actions: FormikHelpers<WordRequest>
        ) => {
            try {
            const payload = {
              ua: capitalizeFirst(values.ua.trim()),
              en: capitalizeFirst(values.en.trim()),
              category: values.category,
              ...(values.category === 'verb' && 
                { isIrregular: values.isIrregular ?? 
                false }),
            };

            await createWord(payload);

            queryClient.invalidateQueries({
                queryKey: ['words']
            });
            queryClient.invalidateQueries({
                queryKey: ['statistics']
            });

            closeAddWord();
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
            actions: FormikHelpers<WordRequest>
        ) => {
            closeAddWord();
            actions.resetForm();
        };

    return (
    <>
        <h2 className={css.title}>Add word</h2>
        <p className={css.text}>Adding a new word to the dictionary is an important step in enriching the language base and expanding the vocabulary.</p>
        <Formik
        initialValues={initialAddWord}
        validationSchema={AddWordSchema}
        onSubmit={handleAddWord}
        >
            {(actions) => (
                <Form>
                <SelectComponent />
                
                <fieldset className={css.fieldset}>
                    <div className={css.fieldContainer}>
                        <label
                        className={css.label}
                        htmlFor={`${fieldId}-ua`}
                        >
                            <Ukraine />
                        </label>
                        <div className={css.inputWrapper}>
                            <Field
                            className={css.flield}
                            type='text'
                            name='ua'
                            id={`${fieldId}-ua`}
                            />
                            <ErrorMessage
                            className={css.error}
                            name='ua'
                            component="span"
                            />
                        </div>
                    </div>
                    <div className={css.fieldContainer}>
                        <label
                        className={css.label}
                        htmlFor={`${fieldId}-en`}
                        >
                            <English />
                        </label>
                        <div className={css.inputWrapper}>
                            <Field
                            className={css.flield}
                            type='text'
                            name='en'
                            id={`${fieldId}-en`}
                            />
                            <ErrorMessage
                            className={css.error}
                            name='en'
                            component="span"
                            />
                        </div>
                    </div>
                </fieldset>
                
                <div className={css.btnContainer}>
                    <button
                    type="submit"
                    className={css.submitbtn}
                    >
                        Add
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
    </>
    )
}
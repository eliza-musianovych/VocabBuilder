import css from './SelectComponent.module.css'

import clsx from 'clsx';

import Select from 'react-select';
import { useAppSelector } from '../../store/hooks';
import type { Category, WordRequest } from '../../types/wordTypes';
import { useFormikContext } from 'formik';

type Option = {
  value: Category;
  label: string;
};

export default function SelectComponent () {
    const categories = useAppSelector((s) => s.categories.items);
    
    const capitalize = (word: string) => {
        return word[0].toUpperCase() + word.slice(1)
    };

    const options: Option[] = categories.map(category => ({
        value: category,
        label: capitalize(category),
    }));

    const { values, setFieldValue } = useFormikContext<WordRequest>();

    const selectedOption = 
    options.find(option => option.value === values.category) 
    ?? 
    null;

    return (
        <fieldset className={css.fieldset}>
            <Select
            classNamePrefix='categories'
            options={options}
            placeholder='Categories'
            components={{
                IndicatorSeparator: () => null,
            }}
            
            value={selectedOption}
            onChange={(selected) => {
                setFieldValue('category', selected?.value);
                setFieldValue(
                    'isIrregular',
                    selected?.value === 'verb' ? false:undefined
                );
            }}
            />

            <fieldset 
            className={clsx(
                css.verbContainer, 
                values.category !== 'verb' && css.hidden
                )}
            >
                <label className={css.label}>
                    <input
                    className={css.input}
                    type="radio"
                    name='verb'
                    checked={values.isIrregular === false}
                    onChange={() => setFieldValue('isIrregular', false)}
                    />
                    <span className={css.customRadio}></span>
                    Regular
                </label>
                <label className={css.label}>
                    <input
                    className={css.input}
                    type="radio"
                    name='verb'
                    checked={values.isIrregular === true}
                    onChange={() => setFieldValue('isIrregular', true)}
                    />
                    <span className={css.customRadio}></span>
                    Irregular
                </label>
            </fieldset>
        </fieldset>
    )
}
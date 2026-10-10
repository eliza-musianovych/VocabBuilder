import css from './Dashboard.module.css'
import Filters from '../Filters/Filters';
import Statistics from '../Statistics/Statistics';
import LearningActions from '../LearningActions/LearningActions';
import type { Category } from '../../types/wordTypes';

type DashboardProps = {
    type: 'dictionary' | 'recommend',
    categories: Category[],
    setKeyword: React.Dispatch<React.SetStateAction<string>>;
    setCategory: React.Dispatch<React.SetStateAction<Category | undefined>>,
    category: string | undefined, 
    setIsIrregular: React.Dispatch<React.SetStateAction<boolean | undefined>>,
};

export default function Dashboard ({ 
    type,
    categories, 
    setKeyword, 
    setCategory,
    category,
    setIsIrregular
}: DashboardProps) {
    return (
        <div className={css.dashboard}>
          <Filters
          categories={categories}
          setKeyword={setKeyword}
          setCategory={setCategory}
          category={category}
          setIsIrregular={setIsIrregular}
          />
          <div className={css.learningContainer}>
            <Statistics />
            <LearningActions type={type} />
          </div>
        </div>
    )
}
import clsx from 'clsx';
import css from './ProgressCell.module.css'
import { buildStyles, CircularProgressbar } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';

type ProgressCellProps = {
    value: number,
    isTablet: boolean,
    isTraining: boolean,
}

export default function ProgressCell ({ value, isTablet, isTraining }: ProgressCellProps) {
    return (
          <div className={clsx(css.container, isTraining && css.trainingContainer)}>  
          <svg
    width="0"
    height="0"
    style={{ position: 'absolute' }}
  >
    <defs>
      <radialGradient
        id="trainingGradient"
        cx="142.5%"
        cy="13.75%"
        r="136.22%"
      >
        <stop offset="0%" stopColor="#fff" />
        <stop offset="100%" stopColor="#85aa9f" />
      </radialGradient>
    </defs>
  </svg>

          {isTablet && 
          <span 
          className={css.progressValue}
          >
            {value}%
          </span>
          }
              <div 
              className={
                isTraining ? 
                css.trainingProgressContainer : 
                css.progressContainer}
              >
                <CircularProgressbar
                  value={value}
                  text={isTraining ? `${value}`: ``}
                  strokeWidth={isTraining ? 10 : 14}
                  className={isTraining ? css.trainingProgress : ''}
                  styles={buildStyles({
                    pathColor: isTraining ? 
                    'url(#trainingGradient)'  
                    : 
                    `#2bd627`,
                    trailColor: isTraining ? 
                    '#fff'
                    : 
                    '#d4f8d3',
                    strokeLinecap: 'round',                    
                  })}
                />
              </div>
          </div>
          );
}
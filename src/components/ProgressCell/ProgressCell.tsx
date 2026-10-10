import css from './ProgressCell.module.css'
import { buildStyles, CircularProgressbar } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';

type ProgressCellProps = {
    value: number,
    isTablet: boolean,
}

export default function ProgressCell ({ value, isTablet }: ProgressCellProps) {
    return (
          <div className={css.container}>  
          {isTablet && <span className={css.progressValue}>{value}%</span>}
              <div style={{ width: 24, height: 24 }}>
                <CircularProgressbar
                  value={value}
                  strokeWidth={14}
                  styles={buildStyles({
                    pathColor: `#2bd627`,
                    trailColor: '#d4f8d3',
                    strokeLinecap: 'round',
                  })}
                />
              </div>
          </div>
          );
}
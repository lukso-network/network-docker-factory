import React from 'react';

import styles from './SettingsTextSubmit.module.scss';

interface Props {
  name: string;
}

const SettingsTextSubmit: React.FC<Props> = ({ name }) => {
  return (
    <label className={styles.inputBox}>
      <span className={styles.inputSpan}>{name}</span>
      <input className={styles.inputText} type="text" name={name} />
    </label>
  );
};

export default SettingsTextSubmit;

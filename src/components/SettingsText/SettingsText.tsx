import React from 'react';

import styles from './SettingsText.module.scss';
import { defaultSettings, Setting } from '@/types/settings';

interface Props {
  name: Setting;
  setSetting: (action: { key: Setting; value: string }) => void;
}

const SettingsText: React.FC<Props> = ({ name, setSetting }) => {
  return (
    <label className={styles.inputBox}>
      <span className={styles.inputSpan}>{name}</span>
      <input
        className={styles.inputText}
        type="text"
        name={name}
        placeholder={defaultSettings[name]}
        onChange={(event) => {
          setSetting({ key: name, value: event.target.value });
        }}
      />
    </label>
  );
};

export default SettingsText;

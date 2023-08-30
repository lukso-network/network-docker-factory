import React from 'react';

import styles from './SettingsTextSubmit.module.scss';
import { Setting, settings } from '@/types/settings';

interface Props {
  name: Setting;
  allSettings: settings;
  setSetting: (
    allSettings: settings,
    settingName: Setting,
    newValue: string,
  ) => void;
}

const SettingsTextSubmit: React.FC<Props> = ({
  name,
  allSettings,
  setSetting,
}) => {
  return (
    <label className={styles.inputBox}>
      <span className={styles.inputSpan}>{name}</span>
      <input
        className={styles.inputText}
        type="text"
        name={name}
        onChange={(event) => {
          setSetting(allSettings, name, event.target.value);
        }}
      />
    </label>
  );
};

export default SettingsTextSubmit;

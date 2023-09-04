import React from 'react';

import styles from './ValidatorButton.module.scss';

interface Props {
  isValidator: boolean;
  setValidator: (newValue: boolean) => void;
}

const ValidatorButton: React.FC<Props> = ({ isValidator, setValidator }) => {
  return (
    <label className={styles.clientButton}>
      <input
        type="checkbox"
        checked={isValidator}
        onChange={(event) => {
          setValidator(event.target.checked);
        }}
        className={styles.radioButton}
      />
      Run as Validator?
    </label>
  );
};

export default ValidatorButton;

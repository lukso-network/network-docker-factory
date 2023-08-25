import React from 'react';

import { Client } from '@/docker';
import styles from './ClientButton.module.scss';

interface Props {
  client: Client;
  selectedClient: Client;
  selectedLayer: string;
  onChange: (newValue: Client) => void;
}

const ClientButton: React.FC<Props> = ({
  client,
  selectedClient,
  selectedLayer,
  onChange,
}) => {
  return (
    <label>
      <div className={styles.clientButton}>
        <input
          type="radio"
          name={selectedLayer}
          checked={selectedClient === client}
          onChange={() => {
            onChange(client);
          }}
          className={styles.radioButton}
        />
        {`  ${client}`}
      </div>
    </label>
  );
};

export default ClientButton;

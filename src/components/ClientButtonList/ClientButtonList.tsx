import React from 'react';

import ClientButton from '@/components/ClientButton';
import { Client } from '@/docker/services';
import styles from './ClientButtonStyles.module.scss';

interface Props {
  clientsList: Client[];
  clientsLayer: string;
  selectedClient: Client;
  onChange: (newValue: Client) => void;
}

const ClientButtonList: React.FC<Props> = ({
  clientsList,
  clientsLayer,
  selectedClient,
  onChange,
}) => {
  const clients: React.JSX.Element[] = [];

  clientsList.forEach((clientOption) => {
    clients.push(
      <div>
        <ClientButton
          client={clientOption}
          selectedClient={selectedClient}
          selectedLayer={clientsLayer}
          onChange={onChange}
        />
      </div>,
    );
  });

  return (
    <div className={styles.clientList}>
      <h1 className={styles.clientListHeader}>{clientsLayer} clients:</h1>
      <pre>{clients}</pre>
    </div>
  );
};

export default ClientButtonList;

import React from 'react';

import ClientButton from '@/components/ClientButton';
import { Client } from '@/docker/services';
import styles from './ClientButtonList.module.scss';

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
      <ClientButton
        client={clientOption}
        selectedClient={selectedClient}
        selectedLayer={clientsLayer}
        onChange={onChange}
      />,
    );
  });

  return <div>{clients}</div>;
};

export default ClientButtonList;

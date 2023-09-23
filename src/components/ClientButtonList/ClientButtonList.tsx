import React from 'react';

import ClientButton from '@/components/ClientButton';
import { Client } from '@/docker/services';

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
  return (
    <div>
      {clientsList.map((clientOption) => (
        <ClientButton
          key={clientOption}
          client={clientOption}
          selectedClient={selectedClient}
          selectedLayer={clientsLayer}
          onChange={onChange}
        />
      ))}
    </div>
  );
};

export default ClientButtonList;

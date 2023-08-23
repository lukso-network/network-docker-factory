import React, { useState } from 'react';

import ClientButton from '@/components/ClientButton';
import { Client } from '@/docker/services';

interface Props {
  clientsList: Client[];
  clientsLayer: string;
  selectedClient: Client;
  setClient: (value: ((prevState: Client) => Client) | Client) => void;
}

const ClientButtonList: React.FC<Props> = ({
  clientsList,
  clientsLayer,
  selectedClient,
  setClient,
}) => {
  let clients: React.JSX.Element[] = [];

  clientsList.forEach((clientOption) => {
    clients.push(
      <div>
        <ClientButton
          client={clientOption}
          selectedClient={selectedClient}
          selectedLayer={clientsLayer}
          setClient={setClient}
        />
      </div>,
    );
  });

  return <div>{clients}</div>;
};

export default ClientButtonList;

import React from 'react';

import { Client } from '@/docker';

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
    <div>
      <input
        type="radio"
        name={selectedLayer}
        checked={selectedClient === client}
        onChange={() => {
          onChange(client);
        }}
      />
      {client}
    </div>
  );
};

export default ClientButton;

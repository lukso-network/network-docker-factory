import React, { useState } from 'react';

import ClientButton from '@/components/ClientButton';

interface Props {
<<<<<<< HEAD
  clientsList: string[];
  clientsLayer: string;
}

const ClientButtonList: React.FC<Props> = ({ clientsList, clientsLayer }) => {
  const [selectedClient, setClient] = useState('none');

  const clients: React.JSX.Element[] = [];

  clientsList.forEach((clientOption) => {
    clients.push(
      <div>
        <ClientButton
          clientName={clientOption}
          selectedClient={selectedClient}
          selectedLayer={clientsLayer}
          setClient={setClient}
        />
      </div>,
=======
    clientsList: string[]
    clientsLayer: string
    selectedClient: string
    setClient: (value: (((prevState: string) => string) | string)) => void,
}

const ClientButtonList: React.FC<Props> = ({clientsList, clientsLayer, selectedClient, setClient}) => {
    let clients: React.JSX.Element[] = []

    clientsList.forEach((clientOption) => {
        clients.push(
            <div>
                <ClientButton clientName={clientOption} selectedClient={selectedClient} selectedLayer={clientsLayer}
                              setClient={setClient}/>
            </div>)
    })

    return (
        <div>{clients}</div>
>>>>>>> Add initial docker-compose files
    );
  });

  return <div>{clients}</div>;
};

export default ClientButtonList;

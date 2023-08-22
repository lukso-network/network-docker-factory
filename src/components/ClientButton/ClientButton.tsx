import React from 'react';

interface Props {
    clientName: string,
    selectedClient: string,
    selectedLayer: string,
    setClient: (value: (((prevState: string) => string) | string)) => void,
}

const ClientButton: React.FC<Props> = ({clientName, selectedClient, selectedLayer, setClient}) => {
    return (
        <div>
            <input
                type="radio"
                name={selectedLayer}
                checked={selectedClient === clientName}
                onChange={() => {
                    setClient(clientName)
                }}
            />
            {clientName}
        </div>
    );
}

export default ClientButton;

import React from 'react';

interface Props {
    clientName: string,
    selectedClient: string,
    setClient: (value: (((prevState: string) => string) | string)) => void,
}

const ClientButton: React.FC<Props> = ({clientName, selectedClient, setClient}) => {
    return (
        <div>
            <input
                type="checkbox"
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

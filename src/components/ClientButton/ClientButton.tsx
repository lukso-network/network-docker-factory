import React from 'react';
import {Client, clientNames} from "@/docker";

interface Props {

    client: Client,
    selectedClient: Client,
    selectedLayer: string,
    setClient: (value: (((prevState: Client) => Client) | Client)) => void,
}

const ClientButton: React.FC<Props> = ({client, selectedClient, selectedLayer, setClient}) => {
    return (
        <div>
            <input
                type="radio"
                name={selectedLayer}
                checked={selectedClient === client}
                onChange={() => {
                    setClient(client)
                }}
            />
            {clientNames.get(client)}
        </div>
    );
}

export default ClientButton;

import React, {useState} from "react";

import ClientButton from "@/components/ClientButton";

interface Props {
    clientsList: string[]
    clientsLayer: string
}

const ClientButtonList: React.FC<Props> = ({clientsList, clientsLayer}) => {
    const [client, setClient] = useState("none")

    return (
        <div>
            <ClientButton clientName={clientsList[0]} selectedClient={client} selectedLayer={clientsLayer} setClient={setClient}/>
            <ClientButton clientName={clientsList[1]} selectedClient={client} selectedLayer={clientsLayer} setClient={setClient}/>
            <ClientButton clientName={clientsList[2]} selectedClient={client} selectedLayer={clientsLayer} setClient={setClient}/>
        </div>
    );
}

export default ClientButtonList;


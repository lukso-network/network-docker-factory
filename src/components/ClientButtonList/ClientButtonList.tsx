import React, {useState} from "react";

import ClientButton from "@/components/ClientButton";

interface Props {
    clientsList: string[]
    clientsLayer: string
}

const ClientButtonList: React.FC<Props> = ({clientsList, clientsLayer}) => {
    const [selectedClient, setClient] = useState("none")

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
    );
}

export default ClientButtonList;


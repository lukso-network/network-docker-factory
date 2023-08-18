import React, {useState} from "react";

import ClientButton from "@/components/ClientButton";

interface Props {
    clientsList: string[]
}

const ClientButtonList: React.FC<Props> = ( { clientsList } ) => {
    const [client, setClient] = useState("none")

    return (
        <div>
            <ClientButton clientName={clientsList[0]} selectedClient={client} setClient={setClient} />
            <ClientButton clientName={clientsList[1]} selectedClient={client} setClient={setClient} />
            <ClientButton clientName={clientsList[2]} selectedClient={client} setClient={setClient} />
        </div>
    );
}

export default ClientButtonList;


import { useState } from 'react';

export function List({}) {
    return (
        <div>
            <label> Choose your execution client: </label>
            <select>
                <option value="Geth">Geth</option>
                <option value="Erigon">Erigon</option>
                <option value="Besu">Besu</option>
            </select>
        </div>
    );
}

// @ts-ignore
export function ClientButtonList( { clientsList } ) {
    const [client, setClient] = useState("none")

    return (
        <div>
            <ClientButton clientName={clientsList[0]} selectedClient={client} setClient={setClient} />
            <ClientButton clientName={clientsList[1]} selectedClient={client} setClient={setClient} />
            <ClientButton clientName={clientsList[2]} selectedClient={client} setClient={setClient} />
        </div>
    );
}


// @ts-ignore
export function ClientButton({ clientName, selectedClient, setClient }) {
    return (
        <div>
            <input
                type="checkbox"
                checked={selectedClient===clientName}
                onChange={() => {setClient(clientName)}}
            />
            {clientName}
        </div>
    );
}

export function ValidatorButton() {
    const [isValidator, setValidator] = useState(false)
    return (
        <div>
            <input
                type="checkbox"
                checked={isValidator}
                onChange={() => {setValidator(!isValidator)}}
            />
            Run as Validator?
        </div>
    );
}
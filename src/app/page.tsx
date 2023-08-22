'use client';

import ClientButtonList from "@/components/ClientButtonList";
import ValidatorButton from "@/components/ValidatorButton";
import ServiceBox from "@/components/ServiceBox"

import {Client} from "@/docker/services"
import {useState} from "react";

export default function Home() {
    const [selectedExecution, setExecClient] = useState(Client.NONE)
    const [selectedConsensus, setConsClient] = useState(Client.NONE)
    const [isValidator, setValidator] = useState(false)

    return (
        <main className="flex min-h-screen flex-col items-center justify-between p-24">
            <h1>Docker factory 🚢🏭</h1>
            <div className="flex flex-row gap-4 grow">
                <div>
                    <ClientButtonList clientsList={[Client.GETH, Client.ERIGON, Client.BESU]} clientsLayer={"Execution"}
                                      selectedClient={selectedExecution} setClient={setExecClient}/>
                    <ClientButtonList clientsList={[Client.PRYSM, Client.LIGHTHOUSE, Client.TEKU]}
                                      clientsLayer={"Consensus"}
                                      selectedClient={selectedConsensus} setClient={setConsClient}/>
                    <ValidatorButton isValidator={isValidator} setValidator={setValidator}/>
                </div>
                <div>
                  <pre>
                      <div>
                        <ServiceBox selectedExec={selectedExecution} selectedCons={selectedConsensus}
                                    isValidator={isValidator}/>
                      </div>
                  </pre>
                </div>
            </div>
        </main>
    );
}

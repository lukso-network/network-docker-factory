'use client';

import ClientButtonList from "@/components/ClientButtonList";
import ValidatorButton from "@/components/ValidatorButton";
import ServiceBox from "@/components/ServiceBox"

import services from "@/docker/services"
import {useState} from "react";

export default function Home() {
    const [selectedExecution, setExecClient] = useState("none")
    const [selectedConsensus, setConsClient] = useState("none")
    const [isValidator, setValidator] = useState(false)

    return (
        <main className="flex min-h-screen flex-col items-center justify-between p-24">
            <h1>Docker factory 🚢🏭</h1>
            <div className="flex flex-row gap-4 grow">
                <div>
                    <ClientButtonList clientsList={["Geth", "Erigon", "Besu"]} clientsLayer={"Execution"}
                                      selectedClient={selectedExecution} setClient={setExecClient}/>
                    <ClientButtonList clientsList={["Prysm", "Lighthouse", "Teku"]} clientsLayer={"Consensus"}
                                      selectedClient={selectedConsensus} setClient={setConsClient}/>
                    <ValidatorButton isValidator={isValidator} setValidator={setValidator}/>
                </div>
                <div>
                  <pre>
                      <div>
                        <ServiceBox selectedExec={selectedExecution} selectedCons={selectedConsensus} isValidator={isValidator}/>
                      </div>
                  </pre>
                </div>
            </div>
        </main>
    );
}

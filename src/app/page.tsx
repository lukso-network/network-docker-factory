'use client';

import ClientButtonList from "@/components/ClientButtonList";
import ValidatorButton from "@/components/ValidatorButton";

export default function Home() {
    return (
        <main className="flex min-h-screen flex-col items-center justify-between p-24">
            <h1>Docker factory 🚢🏭</h1>
            <div className="flex flex-row gap-4 grow">
                <div>
                    <ClientButtonList clientsList={["Geth", "Erigon", "Besu"]} clientsLayer={"Execution"}/>
                    <ClientButtonList clientsList={["Prysm", "Lighthouse", "Teku"]} clientsLayer={"Consensus"}/>
                    <ValidatorButton/>
                </div>
                <div>
                  <pre>
                      <code>Put generated code here</code>
                  </pre>
                </div>
            </div>
        </main>
    );
}

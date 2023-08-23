'use client';

import { useState } from 'react';

import ClientButtonList from '@/components/ClientButtonList';
import ValidatorButton from '@/components/ValidatorButton';
import ServiceBox from '@/components/ServiceBox';
import { Client } from '@/docker/services';

export default function Home() {
  const [selectedExecution, setSelectedExecution] = useState(Client.NONE);
  const [selectedConsensus, setSelectedConsensus] = useState(Client.NONE);
  const [isValidator, setIsValidator] = useState(false);

  return (
    <main className="flex min-h-screen flex-col items-center justify-between p-24">
      <h1>Docker factory 🚢🏭</h1>
      <div className="flex flex-row gap-4 grow">
        <div>
          <ClientButtonList
            clientsList={[Client.GETH, Client.ERIGON, Client.BESU]}
            clientsLayer={'Execution'}
            selectedClient={selectedExecution}
            onChange={(newValue) => {
              setSelectedExecution(newValue);
            }}
          />
          <ClientButtonList
            clientsList={[Client.PRYSM, Client.LIGHTHOUSE, Client.TEKU]}
            clientsLayer={'Consensus'}
            selectedClient={selectedConsensus}
            onChange={(newValue) => {
              setSelectedConsensus(newValue);
            }}
          />
          <ValidatorButton
            isValidator={isValidator}
            setValidator={(newValue) => {
              setIsValidator(newValue);
            }}
          />
        </div>
        <div>
          <ServiceBox
            executionClient={selectedExecution}
            consensusClient={selectedConsensus}
            isValidator={isValidator}
          />
        </div>
      </div>
    </main>
  );
}

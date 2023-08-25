'use client';

import React, { useState } from 'react';

import ClientButtonList from '@/components/ClientButtonList';
import ValidatorButton from '@/components/ValidatorButton';
import ServiceBox from '@/components/ServiceBox';
import { Client } from '@/docker/services';
import styles from './styles.module.scss';

export default function Home() {
  const [selectedExecution, setSelectedExecution] = useState(Client.NONE);
  const [selectedConsensus, setSelectedConsensus] = useState(Client.NONE);
  const [isValidator, setIsValidator] = useState(false);

  return (
    <main className="flex min-h-screen flex-col items-center p-24">
      <h1 className={styles.dockerHeader}>LUKSO Docker factory 🚢🏭</h1>
      <div className="flex flex-row gap-4 bg-gray-50 rounded-md p-2 pt-16 bg-opacity-0">
        <div className={styles.clientListContainer}>
          <h3>Settings</h3>
          <h3 className={styles.clientListHeader}>Execution clients:</h3>
          <ClientButtonList
            clientsList={[Client.GETH, Client.ERIGON, Client.BESU]}
            clientsLayer={'execution'}
            selectedClient={selectedExecution}
            onChange={(newValue) => {
              setSelectedExecution(newValue);
            }}
          />
          <h3 className={styles.clientListHeader}>Consensus clients:</h3>
          <ClientButtonList
            clientsList={[Client.PRYSM, Client.LIGHTHOUSE, Client.TEKU]}
            clientsLayer={'consensus'}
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
        <ServiceBox
          executionClient={selectedExecution}
          consensusClient={selectedConsensus}
          isValidator={isValidator}
        />
      </div>
    </main>
  );
}

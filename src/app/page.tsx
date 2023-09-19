'use client';

import React, { useReducer, useState } from 'react';

import ClientButtonList from '@/components/ClientButtonList';
import ValidatorButton from '@/components/ValidatorButton';
import ServiceBox from '@/components/ServiceBox';
import SettingsText from '../components/SettingsText';
import { Client } from '@/docker/services';
import styles from './styles.module.scss';
import { Setting, defaultSettings, Settings } from '@/types/settings';

function reducer(state: Settings, action: { key: Setting; value: string }) {
  let val = action.value;
  if (val === '') {
    val = defaultSettings[action.key];
  }

  return {
    ...state,
    [action.key]: val,
  };
}

export default function Home() {
  const [selectedExecution, setSelectedExecution] = useState(Client.ERIGON);
  const [selectedConsensus, setSelectedConsensus] = useState(Client.LIGHTHOUSE);
  const [isValidator, setIsValidator] = useState(false);
  const [allSettings, dispatchSettings] = useReducer(reducer, defaultSettings);

  return (
    <main className="flex min-h-screen flex-col items-center p-24">
      <h1 className={styles.dockerHeader}>LUKSO Docker factory 🚢🏭</h1>
      <h2 className="font-sans text-2xl content-ce">
        LUKSO Docker factory is a tool that is used to generate your own node
        docker-compose files. <br />
      </h2>
      <h2 className="font-sans text-2xl pt-12">
        Set up your node in a matter of seconds.
      </h2>
      <p className="mt-12">
        Note: this wizard is still WIP. For more information, please check the{' '}
        <a
          className="text-blue-600 hover:underline"
          href="https://docs.lukso.tech/networks/mainnet/running-a-node"
        >
          LUKSO Docs
        </a>
        .
      </p>
      <div className="flex flex-row gap-4 bg-gray-50 rounded-md p-2 pt-16 bg-opacity-0 w-full">
        <div className={styles.clientListContainer}>
          <h3 className={styles.nonDividingSectionHeader}>
            Execution clients:
          </h3>
          <ClientButtonList
            clientsList={[Client.GETH, Client.ERIGON, Client.BESU]}
            clientsLayer={'execution'}
            selectedClient={selectedExecution}
            onChange={(newValue) => {
              setSelectedExecution(newValue);
            }}
          />
          <h3 className={styles.dividingSectionHeader}>Consensus clients:</h3>
          <ClientButtonList
            clientsList={[Client.PRYSM, Client.LIGHTHOUSE, Client.TEKU]}
            clientsLayer={'consensus'}
            selectedClient={selectedConsensus}
            onChange={(newValue) => {
              setSelectedConsensus(newValue);
            }}
          />
          <h3 className={styles.dividingSectionHeader}>General settings</h3>
          <ValidatorButton
            isValidator={isValidator}
            setValidator={(newValue) => {
              setIsValidator(newValue);
            }}
          />
          <SettingsText
            name={Setting.FeeRecipientAddress}
            setSetting={dispatchSettings}
          />
          <SettingsText
            name={Setting.ExternalIP}
            setSetting={dispatchSettings}
          />
          <h3 className={styles.dividingSectionHeader}>Paths</h3>
          <SettingsText
            name={Setting.KeystorePath}
            setSetting={dispatchSettings}
          />
          <SettingsText
            name={Setting.ConfigsPath}
            setSetting={dispatchSettings}
          />
          <SettingsText
            name={Setting.SecretsPath}
            setSetting={dispatchSettings}
          />
          <SettingsText
            name={Setting.ExecutionDatadirPath}
            setSetting={dispatchSettings}
          />
          <SettingsText
            name={Setting.ConsensusDatadirPath}
            setSetting={dispatchSettings}
          />
          <SettingsText
            name={Setting.ValidatorDatadirPath}
            setSetting={dispatchSettings}
          />
        </div>
        <ServiceBox
          executionClient={selectedExecution}
          consensusClient={selectedConsensus}
          isValidator={isValidator}
          settings={allSettings}
        />
      </div>
    </main>
  );
}

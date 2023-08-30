'use client';

import React, { useState } from 'react';

import ClientButtonList from '@/components/ClientButtonList';
import ValidatorButton from '@/components/ValidatorButton';
import ServiceBox from '@/components/ServiceBox';
import SettingsTextSubmit from '../components/SettingsTextSubmit';
import { Client } from '@/docker/services';
import styles from './styles.module.scss';
import { Setting, defaultSettings } from '@/types/settings';

export default function Home() {
  const [selectedExecution, setSelectedExecution] = useState(Client.NONE);
  const [selectedConsensus, setSelectedConsensus] = useState(Client.NONE);
  const [isValidator, setIsValidator] = useState(false);
  const [allSettings, setAllSettings] = useState(defaultSettings);

  return (
    <main className="flex min-h-screen flex-col items-center p-24">
      <h1 className={styles.dockerHeader}>LUKSO Docker factory 🚢🏭</h1>
      <div className="flex flex-row gap-4 bg-gray-50 rounded-md p-2 pt-16 bg-opacity-0">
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
          <h3 className={styles.dividingSectionHeader}>Settings</h3>
          <ValidatorButton
            isValidator={isValidator}
            setValidator={(newValue) => {
              setIsValidator(newValue);
            }}
          />
          <SettingsTextSubmit
            name={Setting.KeystorePath}
            allSettings={allSettings}
            setSetting={(allSettings, settingName, newValue) => {
              allSettings[settingName] = newValue;
              setAllSettings(allSettings);
            }}
          />
          <SettingsTextSubmit
            name={Setting.ExternalIP}
            allSettings={allSettings}
            setSetting={(allSettings, settingName, newValue) => {
              allSettings[settingName] = newValue;
              setAllSettings(allSettings);
            }}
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

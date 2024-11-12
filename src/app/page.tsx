'use client';

import React, { useReducer, useState } from 'react';

import ClientButtonList from '@/components/ClientButtonList';
import ValidatorButton from '@/components/ValidatorButton';
import ServiceBox from '@/components/ServiceBox';
import SettingsText from '../components/SettingsText';
import { Client } from '@/docker/services';
import styles from './styles.module.scss';
import { Setting, defaultSettings, Settings } from '@/types/settings';
import SyntaxHighlighter from 'react-syntax-highlighter';
import { atelierCaveLight } from 'react-syntax-highlighter/dist/cjs/styles/hljs';
import GetStartedButton from '@/components/GetStartedButton';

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
      <p className={styles.descriptionHeaderAnimated}>
        LUKSO Docker factory is a tool that is used to generate your own node
        docker-compose.yaml files. <br />
        Set up your node in a matter of seconds.
      </p>
      <GetStartedButton />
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
      <div className="flex flex-col items-center gap-4 bg-gray-50 rounded-md p-2 pt-16 bg-opacity-0 w-full">
        <p className={styles.descriptionHeaderAnimated} id="instructions">
          To start your node using LUKSO Docker Factory:
        </p>
        <ol className={styles.instructionsParagraph}>
          <li>Prepare a new folder for your node and enter it</li>
          <li>Select your clients</li>
          <li>Fill the settings</li>
          <li>
            Copy the generated docker-compose.yaml file below and paste it into
            your node folder
          </li>
          <li>
            Install configuration files by running following commands:
            <SyntaxHighlighter
              language="shell"
              style={atelierCaveLight}
              className={styles.scriptsContainer}
            >
              {'$ mkdir ' +
                allSettings[Setting.ConfigsPath] +
                '\n' +
                '$ wget -O ' +
                allSettings[Setting.ConfigsPath] +
                '/genesis.ssz https://raw.githubusercontent.com/lukso-network/network-configs/main/mainnet/shared/genesis.ssz\n' +
                '$ wget -O ' +
                allSettings[Setting.ConfigsPath] +
                '/genesis.json https://raw.githubusercontent.com/lukso-network/network-configs/main/mainnet/shared/genesis.json\n' +
                '$ wget -O ' +
                allSettings[Setting.ConfigsPath] +
                '/config.yaml https://raw.githubusercontent.com/lukso-network/network-configs/main/mainnet/shared/config.yaml\n'}
            </SyntaxHighlighter>
          </li>
          <li>
            Run your node using docker-compose up command (for more information
            about docker-compose visit{' '}
            <a
              className="text-blue-600 hover:underline"
              href="https://docs.docker.com/compose/install/"
            >
              this
            </a>{' '}
            page)
          </li>
        </ol>
        <div className="flex flex-row gap-4">
          <div className={styles.clientListContainer}>
            <h3 className={styles.nonDividingSectionHeader}>
              Execution clients:
            </h3>
            <ClientButtonList
              clientsList={[
                Client.GETH,
                Client.ERIGON,
                Client.NETHERMIND,
                Client.BESU,
              ]}
              clientsLayer={'execution'}
              selectedClient={selectedExecution}
              onChange={(newValue) => {
                setSelectedExecution(newValue);
              }}
            />
            <h3 className={styles.dividingSectionHeader}>Consensus clients:</h3>
            <ClientButtonList
              clientsList={[
                Client.PRYSM,
                Client.LIGHTHOUSE,
                Client.TEKU,
                Client.NIMBUS2,
              ]}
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
      </div>
    </main>
  );
}

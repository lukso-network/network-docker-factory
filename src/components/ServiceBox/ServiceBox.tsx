import React from 'react';
import SyntaxHighlighter from 'react-syntax-highlighter';
import { atomOneDark } from 'react-syntax-highlighter/dist/cjs/styles/hljs';

import styles from './ServiceBox.module.scss';
import { Client, clientServices, validatorServices } from '@/docker/services';
import { Settings } from '@/types/settings';

interface Props {
  executionClient: Client;
  consensusClient: Client;
  isValidator: boolean;
  settings: Settings;
}

const ServiceBox: React.FC<Props> = ({
  executionClient,
  consensusClient,
  isValidator,
  settings,
}) => {
  let validatorService: string | undefined = '';
  if (isValidator) {
    validatorService = validatorServices[consensusClient](settings);
  }

  const template = `version: 3.8
services:
${clientServices[executionClient](settings)}
${clientServices[consensusClient](settings)}
${validatorService}`;

  return (
    <SyntaxHighlighter
      language="yaml"
      style={atomOneDark}
      className={styles.dockerComposeContainer}
      wrapLongLines
    >
      {template}
    </SyntaxHighlighter>
  );
};

export default ServiceBox;

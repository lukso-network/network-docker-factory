import React from 'react';

import { Client, clientServices, validatorServices } from '@/docker/services';

interface Props {
  executionClient: Client;
  consensusClient: Client;
  isValidator: boolean;
}

const ServiceBox: React.FC<Props> = ({
  executionClient,
  consensusClient,
  isValidator,
}) => {
  if (executionClient === Client.NONE && consensusClient === Client.NONE) {
    return <div>Please select your clients!</div>;
  }

  let validatorService: string | undefined = '';
  if (isValidator) {
    validatorService = validatorServices[consensusClient];
  }

  return (
    <pre>
      version: 3.8 <br />
      services: <br />
      {clientServices[executionClient]}
      {clientServices[consensusClient]}
      {validatorService}
    </pre>
  );
};

export default ServiceBox;

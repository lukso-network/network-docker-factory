import React from 'react';
import { Client, clientServices, validatorServices } from '@/docker/services';

interface Props {
  selectedExec: Client;
  selectedCons: Client;
  isValidator: boolean;
}

const ServiceBox: React.FC<Props> = ({
  selectedExec,
  selectedCons,
  isValidator,
}) => {
  if (selectedExec === Client.NONE && selectedCons === Client.NONE) {
    return <div>Please select your clients!</div>;
  }

  let validatorService: string | undefined = '';
  if (isValidator) {
    validatorService = validatorServices.get(selectedCons);
  }

  return (
    <pre>
      version: 3.8 <br />
      services: <br />
      {clientServices.get(selectedExec)}
      {clientServices.get(selectedCons)}
      {validatorService}
    </pre>
  );
};

export default ServiceBox;

export enum Setting {
  FeeRecipientAddress = 'Fee Recipient address',
  ExternalIP = 'External IP',
  KeystorePath = 'Keystore path',
  SecretsPath = 'Secrets path',
  ConfigsPath = 'Configs path',
  ExecutionDatadirPath = 'Execution datadir path',
  ConsensusDatadirPath = 'Consensus datadir path',
  ValidatorDatadirPath = 'Validator datadir path',
}

export type Settings = {
  [Setting.FeeRecipientAddress]: string;
  [Setting.ExternalIP]: string;
  [Setting.KeystorePath]: string;
  [Setting.SecretsPath]: string;
  [Setting.ConfigsPath]: string;
  [Setting.ExecutionDatadirPath]: string;
  [Setting.ConsensusDatadirPath]: string;
  [Setting.ValidatorDatadirPath]: string;
};

export const defaultSettings: Settings = {
  [Setting.ExternalIP]: '0.0.0.0',
  [Setting.KeystorePath]: './keystore',
  [Setting.SecretsPath]: './tmp/secrets',
  [Setting.ConfigsPath]: './configs',
  [Setting.FeeRecipientAddress]: '0x0000000000000000000000000000000000000000',
  [Setting.ExecutionDatadirPath]: './data/execution',
  [Setting.ConsensusDatadirPath]: './data/consensus',
  [Setting.ValidatorDatadirPath]: './data/validator',
};

export enum Setting {
  ExternalIP = 'External IP',
  KeystorePath = 'Keystore path',
}

export type settings = {
  [Setting.ExternalIP]: string;
  [Setting.KeystorePath]: string;
};

export let defaultSettings: settings = {
  [Setting.ExternalIP]: '0.0.0.0',
  [Setting.KeystorePath]: './keystore',
};

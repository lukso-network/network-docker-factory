import { Setting, Settings } from '@/types/settings';

// NOTE: those are MAINNET bootnodes
const executionBootnodes =
  'enode://c2bb19ce658cfdf1fecb45da599ee6c7bf36e5292efb3fb61303a0b2cd07f96c20ac9b376a464d687ac456675a2e4a44aec39a0509bcb4b6d8221eedec25aca2@34.147.73.193:30303,enode://276f14e4049840a0f5aa5e568b772ab6639251149a52ba244647277175b83f47b135f3b3d8d846cf81a8e681684e37e9fc10ec205a9841d3ae219aa08aa9717b@34.32.192.211:30303';

const consensusBootnodes =
  'enr:-MK4QJ-Bt9HATy4GQawPbDDTArtnt_phuWiVVoWKhS7-DSNjVzmGKBI9xKzpyRtpeCWd3qA9737FTdkKGDgtHfF4N-6GAYlzJCVRh2F0dG5ldHOIAAAAAAAAAACEZXRoMpA2ulfbQgAABP__________gmlkgnY0gmlwhCKTScGJc2VjcDI1NmsxoQJNpNUERqKhA8eDDC4tovG3a59NXVOW16JDFAWXoFFTEYhzeW5jbmV0cwCDdGNwgjLIg3VkcIIu4A,enr:-MK4QHcS3JeTtVjOuJyVXvO1E6XJWqiwmhLfodel6vARPI8ve_2q9vVn8LpIL964qBId7zGpSVKw6oOPAaRm2H7ywYiGAYmHDeBbh2F0dG5ldHOIAAAAAAAAAACEZXRoMpA2ulfbQgAABP__________gmlkgnY0gmlwhCIgwNOJc2VjcDI1NmsxoQNGVC8JPcsqsZPoohLP1ujAYpBfS0dBwiz4LeoUQ-k5OohzeW5jbmV0cwCDdGNwgjLIg3VkcIIu4A';

type templateFunc = (s: Settings) => string;

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const noneTemplate = (_: Settings): string => {
  return '';
};

const gethTemplate = (s: Settings): string => {
  return `
  init-geth:
    image: ethereum/client-go:${ClientVersion.Geth}
    container_name: geth-init
    volumes:
      - ${s[Setting.ExecutionDatadirPath]}:/execution_data
      - ${s[Setting.ConfigsPath]}:/configs
    command: >
      --datadir=/execution_data init /configs/genesis.json

  geth:
    image: ethereum/client-go:${ClientVersion.Geth}
    container_name: geth
    depends_on:
      - init-geth
    volumes:
      - ${s[Setting.ExecutionDatadirPath]}:/execution_data
      - ${s[Setting.ConfigsPath]}:/configs
    restart: unless-stopped
    stop_signal: SIGINT
    stop_grace_period: 2m
    command: >
      --datadir=/execution_data
      --ws
      --ws.api "eth,net"
      --ws.addr 0.0.0.0
      --ws.origins "*"
      --http
      --http.api "eth,net"
      --http.addr "0.0.0.0"
      --http.corsdomain "*"
      --http.vhosts "*"
      --maxpeers 50
      --ipcdisable
      --authrpc.jwtsecret /configs/jwt.hex
      --datadir=/execution_data
      --bootnodes ${executionBootnodes}
      --networkid 42
      --verbosity 3
      --metrics
      --metrics.addr "0.0.0.0"
      --miner.gaslimit 42000000
      --miner.gasprice 1000000000
      --nat extip:${s[Setting.ExternalIP]}
    network_mode: host
    logging:
      driver: "local"
      options:
        max-size: "100m"`;
};

const erigonTemplate = (s: Settings): string => {
  return `
  init-erigon:
    image: thorax/erigon:${ClientVersion.Erigon}
    container_name: init-erigon
    volumes:
      - ${s[Setting.ExecutionDatadirPath]}:/execution_data
      - ${s[Setting.ConfigsPath]}:/configs
    command: >
      --datadir=/execution_data init /configs/genesis.json

  erigon:
    image: thorax/erigon:${ClientVersion.Erigon}
    container_name: erigon
    depends_on:
      - init-erigon
    volumes:
      - ${s[Setting.ExecutionDatadirPath]}:/execution_data
      - ${s[Setting.ConfigsPath]}:/configs
    restart: unless-stopped
    stop_signal: SIGINT
    stop_grace_period: 2m
    command: >
      --datadir=/execution_data
      --networkid=42
      --db.size.limit=8TB
      --miner.gaslimit=42000000
      --authrpc.jwtsecret=/configs/jwt.hex
      --snapshots=0
      --nat="extip:${s[Setting.ExternalIP]}"
      --http
      --http.addr="0.0.0.0"
      --http.api="erigon,engine"
      --http.vhosts="*"
      --maxpeers=100
      --authrpc.addr="0.0.0.0"
      --authrpc.port=8551
      --authrpc.vhosts="*"
      --bootnodes="${executionBootnodes}"
      --metrics
      --metrics.addr="0.0.0.0"
    network_mode: host
    logging:
      driver: "local"
      options:
        max-size: "100m"`;
};

const nethermindTemplate = (s: Settings): string => {
  return `
  nethermind:
    image: nethermind/nethermind:${ClientVersion.Nethermind}
    container_name: nethermind
    volumes:
      - ${s[Setting.ExecutionDatadirPath]}:/execution_data
      - ${s[Setting.ConfigsPath]}:/configs
    restart: unless-stopped
    stop_signal: SIGINT
    stop_grace_period: 2m
    command: >
      --config=none.cfg
      --Init.ChainSpecPath=/configs/chainspec.json
      --Init.GenesisHash=$GENESIS_HASH
      --Init.BaseDbPath=/execution_data
      --Sync.SnapSync=true
      --JsonRpc.Host=localhost
      --JsonRpc.Port=8551
      --JsonRpc.Enabled=true
      --JsonRpc.EnabledModules=["eth","web3","net","engine"]
      --JsonRpc.JwtSecretFile=/configs/jwt.hex
      --Discovery.Bootnodes=${executionBootnodes}
      --Merge.Enabled=true
      --KeyStore.KeyStoreDirectory=/execution_data/keystore
      --Network.MaxActivePeers=50
    network_mode: host
    logging:
      driver: "local"
      options:
        max-size: "100m"`;
};

const besuTemplate = (s: Settings): string => {
  return `
  besu:
    image: hyperledger/besu:${ClientVersion.Besu}
    container_name: besu
    volumes:
      - ${s[Setting.ExecutionDatadirPath]}:/execution_data
      - ${s[Setting.ConfigsPath]}:/configs
    restart: unless-stopped
    stop_signal: SIGINT
    stop_grace_period: 2m
    command: >
      --data-path=/execution_data
      --genesis-file=/configs/genesis.json
      --network-id=42
      --engine-jwt-secret=/configs/jwt.hex
      --nat-method=DOCKER
      --p2p-host="${s[Setting.ExternalIP]}"
      --max-peers-25
      --rpc-http-enabled
      --rpc-http-host="0.0.0.0"
      --rpc-http-apis="ETH,NET"
      --rpc-http-cors-origins="*"
      --bootnodes="${executionBootnodes}"
      --metrics-enabled
      --metrics-host="0.0.0.0"
    network_mode: host
    logging:
      driver: "local"
      options:
        max-size: "100m"`;
};

const prysmTemplate = (s: Settings): string => {
  return `
  prysm_beacon:
    image: prysmaticlabs/prysm-beacon-chain:${ClientVersion.Prysm}
    container_name: prysm_beacon
    volumes:
      - ${s[Setting.ConsensusDatadirPath]}:/consensus_data
      - ${s[Setting.ConfigsPath]}:/configs
    restart: unless-stopped
    stop_signal: SIGINT
    stop_grace_period: 2m
    command: >
      --accept-terms-of-use
      --genesis-state=/configs/genesis.ssz
      --chain-config-file=/configs/config.yaml
      --datadir=/consensus_data
      --bootstrap-node ${consensusBootnodes}
      --execution-endpoint=http://localhost:8551
      --jwt-secret=/configs/jwt.hex
      --suggested-fee-recipient ${s[Setting.FeeRecipientAddress]}
      --min-sync-peers=0
      --monitoring-host 0.0.0.0
      --grpc-gateway-host 0.0.0.0
      --rpc-host 0.0.0.0
      --verbosity info
      --p2p-max-peers 70
      --subscribe-all-subnets
      --minimum-peers-per-subnet 0
      --contract-deployment-block 0
      --block-batch-limit 512
      --block-batch-limit-burst-factor 10
      --p2p-host-ip ${s[Setting.ExternalIP]}
      --checkpoint-sync-url=https://checkpoints.mainnet.lukso.network
    network_mode: host
    logging:
      driver: "local"
      options:
        max-size: "100m"`;
};

const lighthouseTemplate = (s: Settings): string => {
  return `
  lighthouse:
    image: sigp/lighthouse:${ClientVersion.Lighthouse}
    container_name: lighthouse
    restart: unless-stopped
    volumes:
      - ${s[Setting.ConsensusDatadirPath]}:/consensus_data
      - ${s[Setting.ConfigsPath]}:/configs
    command:
      - lighthouse
      - --testnet-dir=/configs
      - bn
      - --datadir=/consensus_data
      - --listen-address=0.0.0.0
      - --eth1
      - --http
      - --http-address=0.0.0.0
      - --http-port=4000
      - --enr-udp-port=9000
      - --enr-tcp-port=9000
      - --target-peers=100
      - --discovery-port=9000
      - --enable-private-discovery
      - --enr-address=${s[Setting.ExternalIP]}
      - --execution-jwt=/configs/jwt.hex
      - --execution-endpoint=http://localhost:8551
      - --metrics
      - --metrics-address=0.0.0.0
      - --metrics-allow-origin=*
      - --metrics-port=5054
      - --suggested-fee-recipient=${s[Setting.FeeRecipientAddress]}
      - --boot-nodes=${consensusBootnodes}
      - --slots-per-restore-point=32
      - --checkpoint-sync-url=https://checkpoints.mainnet.lukso.network
    network_mode: host`;
};

const tekuTemplate = (s: Settings): string => {
  return `
  teku:
    image: consensys/teku:${ClientVersion.Teku}
    container_name: teku
    volumes:
      - ${s[Setting.ConsensusDatadirPath]}:/consensus_data
      - ${s[Setting.ConfigsPath]}:/configs
    restart: unless-stopped
    stop_signal: SIGINT
    stop_grace_period: 2m
    command: >
      --initial-state /configs/genesis.ssz
      --network /configs/config.yaml
      --data-path /consensus_data
      --p2p-discovery-bootnodes ${consensusBootnodes}
      --ee-endpoint http://localhost:8551
      --ee-jwt-secret-file /configs/jwt.hex
      --validators-proposer-default-fee-recipient ${
        s[Setting.FeeRecipientAddress]
      }
      --p2p-interface 0.0.0.0
      --p2p-port 9000
      --p2p-peer-lower-bound 0
      --p2p-peer-upper-bound 100
      --p2p-subscribe-all-subnets-enabled
      --metrics-enabled
      --metrics-interface 0.0.0.0
      --rest-api-enabled
      --rest-api-host-allowlist=*
      --rest-api-interface 0.0.0.0
      --rest-api-cors-origins=*
      --checkpoint-sync-url=https://checkpoints.mainnet.lukso.network
      --ignore-weak-subjectivity-period-enabled
    network_mode: host
    logging:
      driver: "local"
      options:
        max-size: "100m"`;
};

const nimbus2Template = (s: Settings): string => {
  return `
  nimbus2_checkpoint:
    image: statusim/nimbus-eth2:multiarch-${ClientVersion['Nimbus-eth2']}
    container_name: nimbus2_checkpoint
    volumes:
      - ${s[Setting.ConsensusDatadirPath]}:/consensus_data
      - ${s[Setting.ConfigsPath]}:/configs
    stop_signal: SIGINT
    stop_grace_period: 2m
    command: >
      trustedNodeSync
      --network=/configs
      --data-dir=/consensus_data
      --trusted-node-url=https://checkpoints.mainnet.lukso.network

  nimbus2:
    image: statusim/nimbus-eth2:multiarch-${ClientVersion['Nimbus-eth2']}
    container_name: nimbus2
    depends_on:
      nimbus2_checkpoint:
        condition: service_completed_successfully
    volumes:
      - ${s[Setting.ConsensusDatadirPath]}:/consensus_data
      - ${s[Setting.ConfigsPath]}:/configs
    restart: unless-stopped
    stop_signal: SIGINT
    stop_grace_period: 2m
    network_mode: host
    command: >
      --network=/configs
      --data-dir=/consensus_data
      --bootstrap-file=/configs/bootnodes.txt
      --genesis-state=/configs/genesis.ssz
      --jwt-secret=/configs/jwt.hex
      --el=['http://127.0.0.1:8551']
      --nat=extip:${s[Setting.ExternalIP]}
      --rest
      --rest-address='127.0.0.1'
      --rest-port=5052
      --suggested-fee-recipient=${s[Setting.FeeRecipientAddress]}`;
};

const prysmValidatorTemplate = (s: Settings): string => {
  return `
  prysm_validator_import:
    image: prysmaticlabs/prysm-validator:${ClientVersion.Prysm}
    container_name: prysm_validator_import
    volumes:
      - ${s[Setting.KeystorePath]}:/keystore
      - ${s[Setting.ValidatorDatadirPath]}:/validator_data
      - ${s[Setting.SecretsPath]}:/tmp/secrets
    command: >
      accounts import
      --accept-terms-of-use
      --keys-dir=/keystore
      --wallet-dir=/keystore/prysm
      --wallet-password-file=/tmp/secrets/password.txt
      --account-password-file=/tmp/secrets/password.txt

  prysm_validator:
    image: prysmaticlabs/prysm-validator:${ClientVersion.Prysm}
    container_name: prysm_validator
    depends_on:
      prysm_beacon:
        condition: service_started
      prysm_validator_import:
        condition: service_completed_successfully
    volumes:
      - ${s[Setting.KeystorePath]}:/keystore
      - ${s[Setting.ValidatorDatadirPath]}:/validator_data
      - ${s[Setting.ConfigsPath]}:/configs
      - ${s[Setting.SecretsPath]}:/tmp/secrets
    restart: unless-stopped
    stop_signal: SIGINT
    stop_grace_period: 2m
    command: >
      --accept-terms-of-use
      --datadir /validator_data
      --wallet-dir /keystore/prysm
      --wallet-password-file /tmp/secrets/password.txt
      --chain-config-file /configs/config.yaml
      --monitoring-host 0.0.0.0
      --grpc-gateway-host 0.0.0.0
      --rpc-host 0.0.0.0
      --suggested-fee-recipient ${s[Setting.FeeRecipientAddress]}
    network_mode: host
    logging:
      driver: "local"
      options:
        max-size: "100m"`;
};

const lighthouseValidatorTemplate = (s: Settings): string => {
  return `
  lighthouse-validator-import:
    image: sigp/lighthouse:${ClientVersion.Lighthouse}
    container_name: lighthouse-validator-import
    volumes:
      - ${s[Setting.KeystorePath]}:/keystore
      - ${s[Setting.ValidatorDatadirPath]}:/validator_data
      - ${s[Setting.SecretsPath]}:/tmp/secrets
    command: >
      lighthouse am validator import
      --datadir=/validator_data
      --directory=/keystore
      --password-file=/tmp/secrets/password.txt
      --reuse-password

  lighthouse-validator:
    image: sigp/lighthouse:${ClientVersion.Lighthouse}
    container_name: lighthouse-validator
    depends_on:
      lighthouse:
        condition: service_started
      lighthouse-validator-import:
        condition: service_completed_successfully
    volumes:
      - ${s[Setting.ValidatorDatadirPath]}:/validator_data
      - ${s[Setting.ConfigsPath]}:/configs
    restart: unless-stopped
    stop_signal: SIGINT
    stop_grace_period: 2m
    command: >
      lighthouse vc
      --testnet-dir=/configs
      --validators-dir=/validator_data/validators
      --beacon-nodes=http://127.0.0.1:4000
      --init-slashing-protection
      --http
      --http-port=5062
      --metrics
      --metrics-port=5057
    network_mode: host`;
};

const tekuValidatorTemplate = (s: Settings): string => {
  return `
  teku_validator:
    image: consensys/teku:${ClientVersion.Teku}
    container_name: teku
    volumes:
      - ${s[Setting.ValidatorDatadirPath]}:/validator_data
      - ${s[Setting.ConfigsPath]}:/configs
      - ${s[Setting.KeystorePath]}:/keystore
    restart: unless-stopped
    stop_signal: SIGINT
    stop_grace_period: 2m
    command: > vc
      --beacon-node-api-endpoint: http://localhost:5051
      --validator-keys: /keystore
      --data-path: ./testnet-data/validator
      --network: /configs/config.yaml
      --metrics-enabled: true
      --metrics-port: 8009
      --validators-proposer-default-fee-recipient ${
        s[Setting.FeeRecipientAddress]
      }
    network_mode: host
    logging:
      driver: "local"
      options:
        max-size: "100m"`; // TODO: Make sure that Teku validator is integrated into consensus service (adding keystores flag instead of a whole new service)
};

const nimbus2ValidatorTemplate = (s: Settings): string => {
  return `
  nimbus2_validator_import:
    image: statusim/nimbus-eth2:multiarch-${ClientVersion['Nimbus-eth2']}
    container_name: nimbus2_validator_import
    volumes:
      - ${s[Setting.ValidatorDatadirPath]}:/validator_data
      - ${s[Setting.ConfigsPath]}:/configs
      - ${s[Setting.KeystorePath]}:/keystore
    command: >
      deposits
      import
      --data-dir=/validator_data/wallet
      --network=/configs
      /keystore

  nimbus_validator:
    image: statusim/nimbus-eth2:multiarch-${ClientVersion['Nimbus-eth2']}
    container_name: nimbus2_validator
    depends_on:
      nimbus2_validator_import:
        condition: service_completed_successfully
      nimbus2:
        condition: service_started
    volumes:
      - ${s[Setting.ValidatorDatadirPath]}:/validator_data
    restart: unless-stopped
    stop_signal: SIGINT
    stop_grace_period: 2m
    network_mode: host
    command: >
      nimbus_validator_client
      --data-dir=/validator_data
      --validators-dir=/validator_data/wallet/validators
      --secrets-dir=/validator_data/wallet/secrets
      --beacon-node=['127.0.0.1:5052']`;
};

export enum Client {
  NONE = 'None',
  GETH = 'Geth',
  ERIGON = 'Erigon',
  BESU = 'Besu',
  NETHERMIND = 'Nethermind',
  PRYSM = 'Prysm',
  LIGHTHOUSE = 'Lighthouse',
  TEKU = 'Teku',
  NIMBUS2 = 'Nimbus-eth2',
}

export const clientServices: Record<Client, templateFunc> = {
  [Client.NONE]: noneTemplate,
  [Client.GETH]: gethTemplate,
  [Client.ERIGON]: erigonTemplate,
  [Client.BESU]: besuTemplate,
  [Client.NETHERMIND]: nethermindTemplate,
  [Client.PRYSM]: prysmTemplate,
  [Client.LIGHTHOUSE]: lighthouseTemplate,
  [Client.TEKU]: tekuTemplate,
  [Client.NIMBUS2]: nimbus2Template,
};

export const validatorServices: Record<Client, templateFunc> = {
  [Client.NONE]: noneTemplate,
  [Client.GETH]: noneTemplate,
  [Client.ERIGON]: noneTemplate,
  [Client.BESU]: noneTemplate,
  [Client.NETHERMIND]: noneTemplate,
  [Client.PRYSM]: prysmValidatorTemplate,
  [Client.LIGHTHOUSE]: lighthouseValidatorTemplate,
  [Client.TEKU]: tekuValidatorTemplate,
  [Client.NIMBUS2]: nimbus2ValidatorTemplate,
};

export const ClientVersion: Record<Client, string> = {
  [Client.GETH]: 'v1.14.7',
  [Client.ERIGON]: 'v2.60.4',
  [Client.BESU]: '24.7.0',
  [Client.NETHERMIND]: '1.27.0',
  [Client.PRYSM]: 'v5.0.4',
  [Client.LIGHTHOUSE]: 'v5.2.1',
  [Client.TEKU]: '24.6.1',
  [Client.NIMBUS2]: 'v24.10.0',
  [Client.NONE]: '',
};

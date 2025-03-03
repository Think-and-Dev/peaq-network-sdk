import { Sdk } from './index';

const customFields = {
  prefix: 'peaq',
  controller: '5FEw7aWmqcnWDaMcwjKyGtJMjQfqYGxXmDWKVfcpnEPmUM7q',
  signature: {
    type: 'Ed25519VerificationKey2020',
    issuer: '0x',
    hash: '0x',
  },
  services: [
    {
      id: '#emailSignature',
      type: 'emailSignature',
      data: '0x',
    },
    {
      id: '#owner',
      type: 'owner',
      data: '0x',
    },
  ],
};

const test = async () => {
  const did_hash = await Sdk.generateDidDocument({
    address: '',
    customDocumentFields: customFields,
  });

  console.log(did_hash);
};

test();

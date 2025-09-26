export class FhevmDecryptionSignature {
    publicKey;
    privateKey;
    signature;
    contractAddresses;
    userAddress;
    startTimestamp;
    durationDays;
    eip712;
    constructor(publicKey, privateKey, signature, contractAddresses, userAddress, startTimestamp, durationDays, eip712) {
        this.publicKey = publicKey;
        this.privateKey = privateKey;
        this.signature = signature;
        this.contractAddresses = contractAddresses;
        this.userAddress = userAddress;
        this.startTimestamp = startTimestamp;
        this.durationDays = durationDays;
        this.eip712 = eip712;
    }
    static async loadOrSign(instance, contractAddresses, signer, storage, keyPair) {
        const userAddress = (await signer.getAddress());
        const key = `${userAddress}:${contractAddresses.sort().join(",")}`;
        const cached = storage.getItem(key);
        if (cached) {
            try {
                return JSON.parse(cached);
            }
            catch { }
        }
        const { publicKey, privateKey } = keyPair ?? instance.generateKeypair();
        const startTimestamp = Math.floor(Date.now() / 1000);
        const durationDays = 365;
        const eip712 = instance.createEIP712(publicKey, contractAddresses, startTimestamp, durationDays);
        const signature = await signer.signTypedData(eip712.domain, { UserDecryptRequestVerification: eip712.types.UserDecryptRequestVerification }, eip712.message);
        const sig = new FhevmDecryptionSignature(publicKey, privateKey, signature, contractAddresses, userAddress, startTimestamp, durationDays, eip712);
        storage.setItem(key, JSON.stringify(sig));
        return sig;
    }
}

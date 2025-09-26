import { JsonRpcProvider } from "ethers";
import { RelayerSDKLoader, isFhevmWindowType } from "./RelayerSDKLoader";
export class FhevmReactError extends Error {
    code;
    constructor(code, message, options) {
        super(message, options);
        this.code = code;
        this.name = "FhevmReactError";
    }
}
const isFhevmInitialized = () => {
    if (!isFhevmWindowType(window, console.log))
        return false;
    return window.relayerSDK.__initialized__ === true;
};
const fhevmLoadSDK = () => {
    const loader = new RelayerSDKLoader({ trace: console.log });
    return loader.load();
};
const fhevmInitSDK = async (options) => {
    if (!isFhevmWindowType(window, console.log)) {
        throw new Error("window.relayerSDK is not available");
    }
    const result = await window.relayerSDK.initSDK(options);
    window.relayerSDK.__initialized__ = result;
    if (!result)
        throw new Error("window.relayerSDK.initSDK failed.");
    return true;
};
export class FhevmAbortError extends Error {
    constructor(message = "FHEVM operation was cancelled") { super(message); this.name = "FhevmAbortError"; }
}
async function getChainId(providerOrUrl) {
    if (typeof providerOrUrl === "string") {
        const provider = new JsonRpcProvider(providerOrUrl);
        const net = await provider.getNetwork();
        return Number(net.chainId);
    }
    const chainId = await providerOrUrl.request({ method: "eth_chainId" });
    return Number.parseInt(chainId, 16);
}
async function getWeb3Client(rpcUrl) {
    const rpc = new JsonRpcProvider(rpcUrl);
    try {
        return await rpc.send("web3_clientVersion", []);
    }
    finally {
        rpc.destroy();
    }
}
async function tryFetchFHEVMHardhatNodeRelayerMetadata(rpcUrl) {
    const version = await getWeb3Client(rpcUrl);
    if (typeof version !== "string" || !version.toLowerCase().includes("hardhat"))
        return undefined;
    const rpc = new JsonRpcProvider(rpcUrl);
    try {
        return await rpc.send("fhevm_relayer_metadata", []);
    }
    catch {
        return undefined;
    }
    finally {
        rpc.destroy();
    }
}
async function resolve(providerOrUrl, mockChains) {
    const chainId = await getChainId(providerOrUrl);
    let rpcUrl = typeof providerOrUrl === "string" ? providerOrUrl : undefined;
    const _mockChains = { 31337: "http://localhost:8545", ...(mockChains ?? {}) };
    if (Object.hasOwn(_mockChains, chainId)) {
        if (!rpcUrl)
            rpcUrl = _mockChains[chainId];
        return { isMock: true, chainId, rpcUrl: rpcUrl };
    }
    return { isMock: false, chainId, rpcUrl };
}
export const createFhevmInstance = async (parameters) => {
    const { signal, onStatusChange, provider: providerOrUrl, mockChains } = parameters;
    const throwIfAborted = () => { if (signal.aborted)
        throw new FhevmAbortError(); };
    const notify = (status) => { onStatusChange?.(status); };
    const { isMock, rpcUrl, chainId } = await resolve(providerOrUrl, mockChains);
    if (isMock) {
        const meta = await tryFetchFHEVMHardhatNodeRelayerMetadata(rpcUrl);
        if (meta) {
            notify("creating");
            const fhevmMock = await import("./mock/fhevmMock");
            const instance = await fhevmMock.fhevmMockCreateInstance({ rpcUrl, chainId, metadata: meta });
            throwIfAborted();
            return instance;
        }
    }
    throwIfAborted();
    if (!isFhevmWindowType(window, console.log)) {
        notify("sdk-loading");
        await fhevmLoadSDK();
        throwIfAborted();
        notify("sdk-loaded");
    }
    if (!isFhevmInitialized()) {
        notify("sdk-initializing");
        await fhevmInitSDK();
        throwIfAborted();
        notify("sdk-initialized");
    }
    const relayerSDK = window.relayerSDK;
    const aclAddress = relayerSDK.SepoliaConfig.aclContractAddress;
    if (typeof aclAddress !== "string" || !aclAddress.startsWith("0x"))
        throw new Error(`Invalid address: ${aclAddress}`);
    notify("creating");
    const instance = await relayerSDK.createInstance({ ...relayerSDK.SepoliaConfig, network: providerOrUrl });
    throwIfAborted();
    return instance;
};

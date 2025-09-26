import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useMemo, useState } from "react";
import { ethers } from "ethers";
import { useFhevm } from "@/fhevm/useFhevm";
import { WalletAddress } from "@/components/WalletAddress";
import { Navigation } from "@/components/Navigation";
import { UploadPage } from "./UploadPage";
import { AlbumPage } from "./AlbumPage";
import { MyPhotosPage } from "./MyPhotosPage";
import { BrowsePage } from "./BrowsePage";
import { PhotoAlbumAddresses } from "@/abi/PhotoAlbumAddresses";
export function App() {
    const [provider, setProvider] = useState(undefined);
    const [signer, setSigner] = useState(undefined);
    const [chainId, setChainId] = useState(undefined);
    const [currentPage, setCurrentPage] = useState('upload');
    useEffect(() => {
        const w = window.ethereum;
        if (!w)
            return;
        setProvider(w);
        (async () => {
            const _chainId = await w.request({ method: "eth_chainId" });
            setChainId(parseInt(_chainId, 16));
        })();
    }, []);
    const { instance, status } = useFhevm({ provider, chainId, enabled: true });
    useEffect(() => {
        if (!provider)
            return;
        const p = new ethers.BrowserProvider(provider);
        (async () => {
            try {
                await provider.request?.({ method: "eth_requestAccounts" });
                const s = await p.getSigner();
                setSigner(s);
            }
            catch { }
        })();
    }, [provider]);
    const currentAddress = useMemo(() => (chainId ? PhotoAlbumAddresses[String(chainId)]?.address : undefined), [chainId]);
    const renderCurrentPage = () => {
        switch (currentPage) {
            case 'upload':
                return _jsx(UploadPage, { instance: instance, chainId: chainId, signer: signer, provider: provider });
            case 'album':
                return _jsx(AlbumPage, { instance: instance, chainId: chainId, signer: signer, provider: provider });
            case 'photos':
                return _jsx(MyPhotosPage, { chainId: chainId, signer: signer, provider: provider });
            case 'browse':
                return _jsx(BrowsePage, { chainId: chainId, signer: signer, provider: provider });
            default:
                return _jsx(UploadPage, { instance: instance, chainId: chainId, signer: signer, provider: provider });
        }
    };
    return (_jsx("div", { className: "min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 py-8 px-4", children: _jsxs("div", { className: "max-w-7xl mx-auto", children: [_jsxs("div", { className: "text-center mb-8 fade-in", children: [_jsx("h1", { className: "text-5xl font-bold text-gray-800 mb-3", children: "\uD83D\uDCF8 Blockchain Photo Album" }), _jsx("p", { className: "text-xl text-gray-600 font-medium", children: "Privacy-Protected Photo Album DApp powered by FHEVM" })] }), _jsx("div", { className: "bg-white rounded-2xl card-shadow p-8 mb-8 fade-in border-2 border-gray-100", children: _jsxs("div", { className: "grid grid-cols-1 md:grid-cols-4 gap-6", children: [_jsxs("div", { className: "text-center", children: [_jsx("div", { className: "text-sm text-gray-500 mb-2 font-medium", children: "FHEVM Status" }), _jsx("div", { className: `font-bold text-lg ${status === 'ready' ? 'text-green-600' : 'text-yellow-600'}`, children: status === 'ready' ? '✅ Ready' : '⏳ Loading' })] }), _jsxs("div", { className: "text-center", children: [_jsx("div", { className: "text-sm text-gray-500 mb-2 font-medium", children: "Network ID" }), _jsx("div", { className: "font-bold text-blue-600 text-lg", children: chainId ?? "Not Connected" })] }), _jsx("div", { className: "text-center", children: _jsx(WalletAddress, { signer: signer }) }), _jsxs("div", { className: "text-center", children: [_jsx("div", { className: "text-sm text-gray-500 mb-2 font-medium", children: "Contract Address" }), _jsx("div", { className: "font-mono text-xs text-gray-700 break-all font-semibold", children: currentAddress ? `${currentAddress.slice(0, 6)}...${currentAddress.slice(-4)}` : "Not Deployed" })] })] }) }), _jsx(Navigation, { currentPage: currentPage, onPageChange: setCurrentPage }), _jsx("div", { className: "fade-in", children: renderCurrentPage() })] }) }));
}

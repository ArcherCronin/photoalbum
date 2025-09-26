import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useState } from "react";
export function WalletAddress(props) {
    const { signer } = props;
    const [address, setAddress] = useState(undefined);
    useEffect(() => {
        let mounted = true;
        (async () => {
            try {
                if (!signer) {
                    if (mounted)
                        setAddress(undefined);
                    return;
                }
                const addr = await signer.getAddress();
                if (mounted)
                    setAddress(addr);
            }
            catch {
                if (mounted)
                    setAddress(undefined);
            }
        })();
        return () => { mounted = false; };
    }, [signer]);
    return (_jsxs("div", { children: [_jsx("div", { className: "text-sm text-gray-500 mb-1 font-medium", children: "Wallet Address" }), _jsxs("div", { className: "flex items-center space-x-2", children: [_jsx("div", { className: `w-3 h-3 rounded-full ${address ? 'bg-green-500' : 'bg-red-500'}` }), _jsx("div", { className: "font-mono text-xs text-gray-700 break-all font-semibold", children: address ? `${address.slice(0, 6)}...${address.slice(-4)}` : "Not Connected" })] })] }));
}

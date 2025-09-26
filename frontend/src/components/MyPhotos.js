import { jsxs as _jsxs, jsx as _jsx } from "react/jsx-runtime";
import { useEffect } from "react";
import { useMyPhotos } from "@/hooks/useMyPhotos";
export function MyPhotos(props) {
    const { chainId, signer, provider } = props;
    const my = useMyPhotos({ chainId, signer, provider });
    useEffect(() => {
        // 切换网络或账户后，用户可手动点击刷新。也可在这里自动刷新
    }, [chainId, signer]);
    return (_jsxs("div", { children: [_jsxs("div", { className: "flex justify-between items-center mb-6", children: [_jsxs("div", { className: "text-sm text-gray-600 font-medium", children: ["Total: ", my.photos.length, " photos"] }), _jsx("button", { onClick: my.refresh, disabled: !chainId || !signer, className: "px-6 py-3 bg-green-600 text-white rounded-2xl hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed btn-hover transition-all text-sm font-semibold", children: "\uD83D\uDD04 Refresh Photos" })] }), my.photos.length === 0 ? (_jsxs("div", { className: "text-center py-16 text-gray-500", children: [_jsx("div", { className: "text-6xl mb-6", children: "\uD83D\uDDBC\uFE0F" }), _jsx("div", { className: "text-xl mb-3 font-semibold", children: "No Photos Uploaded Yet" }), _jsx("div", { className: "text-gray-400", children: "Upload your first photo to get started!" })] })) : (_jsx("div", { className: "photo-grid", children: my.photos.map((p) => (_jsxs("div", { className: "bg-gray-50 rounded-2xl p-6 border-2 border-gray-200 hover:border-green-300 transition-all duration-200 hover:shadow-lg", children: [_jsxs("div", { className: "flex items-center justify-between mb-4", children: [_jsxs("span", { className: "bg-green-100 text-green-800 px-3 py-2 rounded-2xl text-xs font-bold", children: ["Photo #", p.photoId] }), _jsx("span", { className: "text-xs text-gray-500 bg-white px-2 py-1 rounded-2xl", children: new Date(p.timestamp * 1000).toLocaleDateString('en-US') })] }), _jsxs("div", { className: "space-y-4", children: [_jsxs("div", { children: [_jsx("div", { className: "text-xs text-gray-500 mb-2 font-semibold", children: "Metadata URI" }), _jsx("div", { className: "text-sm text-gray-700 break-all bg-white p-3 rounded-2xl border-2 border-gray-100", children: p.metadataURI || "No metadata available" })] }), _jsxs("div", { children: [_jsx("div", { className: "text-xs text-gray-500 mb-2 font-semibold", children: "Content Hash" }), _jsx("div", { className: "text-xs font-mono text-gray-600 break-all bg-white p-3 rounded-2xl border-2 border-gray-100", children: p.contentHash })] })] }), _jsx("div", { className: "mt-4 pt-4 border-t-2 border-gray-200", children: _jsxs("div", { className: "text-xs text-gray-500 font-medium", children: ["Uploaded: ", new Date(p.timestamp * 1000).toLocaleString('en-US', {
                                        year: 'numeric',
                                        month: 'short',
                                        day: 'numeric',
                                        hour: '2-digit',
                                        minute: '2-digit'
                                    })] }) })] }, p.photoId))) })), my.message && (_jsx("div", { className: "mt-6 p-4 bg-green-50 border-2 border-green-200 rounded-2xl", children: _jsx("div", { className: "text-green-800 text-sm font-medium", children: my.message }) }))] }));
}

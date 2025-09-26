import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { MyPhotos } from "@/components/MyPhotos";
export function MyPhotosPage({ chainId, signer, provider }) {
    return (_jsx("div", { className: "space-y-8", children: _jsxs("div", { className: "bg-white rounded-2xl card-shadow p-8 fade-in", children: [_jsxs("div", { className: "flex items-center mb-8", children: [_jsx("div", { className: "w-12 h-12 bg-green-100 rounded-2xl flex items-center justify-center mr-4", children: _jsx("span", { className: "text-green-600 text-2xl", children: "\uD83D\uDDBC\uFE0F" }) }), _jsxs("div", { children: [_jsx("h2", { className: "text-2xl font-bold text-gray-800", children: "My Photo Collection" }), _jsx("p", { className: "text-gray-600 mt-1", children: "View and manage all your uploaded photos" })] })] }), _jsx(MyPhotos, { chainId: chainId, signer: signer, provider: provider })] }) }));
}

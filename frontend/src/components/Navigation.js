import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export function Navigation({ currentPage, onPageChange }) {
    const pages = [
        { id: 'upload', name: 'Upload', icon: '📤', description: 'Upload Photos' },
        { id: 'album', name: 'Create Album', icon: '🎨', description: 'Create NFT Album' },
        { id: 'photos', name: 'My Photos', icon: '🖼️', description: 'View My Photos' },
        { id: 'browse', name: 'Browse', icon: '🌐', description: 'Browse Albums' },
    ];
    return (_jsx("nav", { className: "bg-white rounded-2xl card-shadow p-2 mb-8 fade-in", children: _jsx("div", { className: "flex flex-wrap justify-center gap-2", children: pages.map((page) => (_jsxs("button", { onClick: () => onPageChange(page.id), className: `flex items-center px-6 py-4 rounded-2xl transition-all duration-300 font-semibold ${currentPage === page.id
                    ? 'bg-blue-600 text-white shadow-lg transform scale-105'
                    : 'text-gray-600 hover:bg-gray-100 hover:text-gray-800'}`, children: [_jsx("span", { className: "text-xl mr-3", children: page.icon }), _jsxs("div", { className: "text-left", children: [_jsx("div", { className: "font-bold", children: page.name }), _jsx("div", { className: `text-xs ${currentPage === page.id ? 'text-blue-100' : 'text-gray-500'}`, children: page.description })] })] }, page.id))) }) }));
}

// --- DADOS DE EXEMPLO ---
const salesData = [
    { pos: 1, name: 'Michael', initials: 'MI', points: 56.23, smm: 21.73, vct: 2.5, litrosVendidos: 15209, anc: 2.5, npca: 30, prosp: 0, erf: -1, visits: 2.5 },
    { pos: 2, name: 'Esequiel', initials: 'ES', points: 53.33, smm: 19.83, vct: 0.5, litrosVendidos: 60471, anc: 2.5, npca: 30, prosp: 0, erf: 0, visits: 0 },
    { pos: 3, name: 'Airton', initials: 'AI', points: 35.93, smm: 26.73, vct: 0.5, litrosVendidos: 48105, anc: 0.2, npca: 6.0, prosp: 0.5, erf: -1, visits: 0 },
    { pos: 4, name: 'Luiz', initials: 'LU', points: 34.22, smm: 28.72, vct: 0.5, litrosVendidos: 114061, anc: 0.2, npca: 4.5, prosp: 0, erf: 0, visits: 0 },
    { pos: 5, name: 'Viviane', initials: 'VI', points: 32.30, smm: 20.10, vct: 0.5, litrosVendidos: 6031, anc: 0.2, npca: 4.5, prosp: 0, erf: -3, visits: 0 },
    { pos: 6, name: 'Reinaldo', initials: 'RE', points: 24.50, smm: 7.30, vct: 10, litrosVendidos: 1915, anc: 0.2, npca: 4.5, prosp: 0.5, erf: -1, visits: 10 },
    { pos: 7, name: 'Aécio', initials: 'AE', points: 23.04, smm: 14.34, vct: 0.5, litrosVendidos: 4303, anc: 0.2, npca: 4.5, prosp: 0, erf: 0, visits: 0 },
    { pos: 8, name: 'Giovanni', initials: 'GI', points: 21.22, smm: 14.22, vct: 0.5, litrosVendidos: 56860, anc: 1.5, npca: 4.5, prosp: 0, erf: 0, visits: 0 },
    { pos: 9, name: 'Fernando', initials: 'FE', points: 21.06, smm: 16.86, vct: 0.5, litrosVendidos: 24445, anc: 0.2, npca: 6, prosp: 0, erf: -3, visits: 0 },
    { pos: 10, name: 'Everton', initials: 'EV', points: 18.52, smm: 15.02, vct: 0.5, litrosVendidos: 22528, anc: 1.5, npca: 6, prosp: 0.5, erf: -8, visits: 0 },
    { pos: 11, name: 'Welter', initials: 'WE', points: 14.11, smm: 9.61, vct: 0.5, litrosVendidos: 2403, anc: 1.5, npca: 6, prosp: 0, erf: -4, visits: 0 },
    { pos: 12, name: 'Anderson', initials: 'AD', points: 12.51, smm: 15.81, vct: 0.5, litrosVendidos: 1915, anc: 0.2, npca: 4.5, prosp: 0.5, erf: -9, visits: 0 },
];
    

// DADOS MENSAIS DE EXEMPLO
const augustData = [
    { pos: 1, name: 'Airton', initials: 'AI', points: 95.53, smm: 90.03, vct: 0, anc: 0.5, npca: 6, prosp: 0, erf: -1, visits: 0 },
    { pos: 2, name: 'Luiz', initials: 'LU', points: 73.40, smm: 73.40, vct: 0, anc: 0, npca: 0, prosp: 0, erf: 0, visits: 0 },
    { pos: 3, name: 'Michael', initials: 'MI', points: 49.57, smm: 45.57, vct: 0, anc: 0, npca: 4.5, prosp: 0.5, erf: -1, visits: 0 },
    { pos: 4, name: 'Viviane', initials: 'VI', points: 45.86, smm: 43.36, vct: 0, anc: 0, npca: 0, prosp: 3.5, erf: -1, visits: 0 },
    { pos: 5, name: 'Esequiel', initials: 'ES', points: 43.39, smm: 37.19, vct: 0, anc: 0.2, npca: 6, prosp: 0, erf: 0, visits: 0 },
    { pos: 6, name: 'Fernando', initials: 'FE', points: 40.48, smm: 36.48, vct: 0, anc: 0, npca: 4.5, prosp: 0.5, erf: -1, visits: 0 },
    { pos: 7, name: 'Aécio', initials: 'AE', points: 32.64, smm: 28.44, vct: 0.5, anc: 0.2, npca: 0, prosp: 3.5, erf: 0, visits: 0 },
    { pos: 8, name: 'Everton', initials: 'EV', points: 24.03, smm: 21.83, vct: 0, anc: 0.2, npca: 4.5, prosp: 0.5, erf: -3, visits: 0 },
    { pos: 9, name: 'Giovanni', initials: 'GI', points: 22.12, smm: 21.92, vct: 0, anc: 0.2, npca: 0, prosp: 0, erf: 0, visits: 0 },
    { pos: 10, name: 'Anderson', initials: 'AN', points: 16.26, smm: 22.56, vct: 0, anc: 0.2, npca: 0, prosp: 0.5, erf: -7, visits: 0 },
    { pos: 11, name: 'Welter', initials: 'WE', points: 15.85, smm: 16.85, vct: 0.5, anc: 1.5, npca: 0, prosp: 0, erf: -3, visits: 0 },
    { pos: 12, name: 'Reinaldo', initials: 'RE', points: 8.54, smm: 9.04, vct: 0, anc: 0, npca: 0, prosp: 0.5, erf: -1, visits: 0 },
];
// Esta linha ordena a lista e calcula a posição automaticamente
augustData.sort((a, b) => b.points - a.points).forEach((v, i) => v.pos = i + 1);

const septemberData = [
{ pos: 1, name: 'Michael', initials: 'MI', points: 56.23, smm: 21.73, vct: 2.5, litrosVendidos: 40515, anc: 2.5, npca: 30, prosp: 0, erf: -1, visits: 0 },
    { pos: 2, name: 'Esequiel', initials: 'ES', points: 53.33, smm: 19.83, vct: 0.5, litrosVendidos: 73399, anc: 2.5, npca: 30, prosp: 0, erf: 0, visits: 0 },
    { pos: 3, name: 'Airton', initials: 'AI', points: 35.93, smm: 26.73, vct: 0.5, litrosVendidos: 7974, anc: 0.2, npca: 6.0, prosp: 0.5, erf: -1, visits: 0 },
    { pos: 4, name: 'Luiz', initials: 'LU', points: 34.22, smm: 28.72, vct: 0.5, litrosVendidos: 3252, anc: 0.2, npca: 4.5, prosp: 0, erf: 0, visits: 0 },
    { pos: 5, name: 'Viviane', initials: 'VI', points: 32.30, smm: 20.10, vct: 0.5, litrosVendidos: 28360, anc: 0.2, npca: 4.5, prosp: 0, erf: -3, visits: 0 },
    { pos: 6, name: 'Reinaldo', initials: 'RE', points: 24.50, smm: 7.30, vct: 10, litrosVendidos: 13225, anc: 0.2, npca: 4.5, prosp: 0.5, erf: -1, visits: 0 },
    { pos: 7, name: 'Aécio', initials: 'AE', points: 23.04, smm: 14.34, vct: 0.5, litrosVendidos: 5133, anc: 0.2, npca: 4.5, prosp: 0, erf: 0, visits: 4 },
    { pos: 8, name: 'Giovanni', initials: 'GI', points: 21.22, smm: 14.22, vct: 0.5, litrosVendidos: 8188, anc: 1.5, npca: 4.5, prosp: 0, erf: 0, visits: 0 },
    { pos: 9, name: 'Fernando', initials: 'FE', points: 21.06, smm: 16.86, vct: 0.5, litrosVendidos: 21916, anc: 0.2, npca: 6, prosp: 0, erf: -3, visits: 0 },
    { pos: 10, name: 'Everton', initials: 'EV', points: 18.52, smm: 15.02, vct: 0.5, litrosVendidos: 18047, anc: 1.5, npca: 6, prosp: 0.5, erf: -8, visits: 0 },
    { pos: 11, name: 'Welter', initials: 'WE', points: 14.11, smm: 9.61, vct: 0.5, litrosVendidos: 1053, anc: 1.5, npca: 6, prosp: 0, erf: -4, visits: 5 },
    { pos: 12, name: 'Anderson', initials: 'AD', points: 12.51, smm: 15.81, vct: 0.5, litrosVendidos: 565, anc: 0.2, npca: 4.5, prosp: 0.5, erf: -9, visits: 0 },
];
septemberData.sort((a, b) => b.points - a.points).forEach((v, i) => v.pos = i + 1);

const octoberData = salesData.map(v => ({...v})).sort((a,b) => b.points - a.points).map((v, i) => ({...v, pos: i + 1}));
const novemberData = salesData.map(v => ({...v})).sort((a,b) => b.vct - a.vct).map((v, i) => ({...v, pos: i + 1}));

// --- LÓGICA DE NAVEGAÇÃO ENTRE PÁGINAS ---
const navLinks = document.querySelectorAll('.nav-link');
const pages = document.querySelectorAll('.page');

function showPage(pageId) {
    pages.forEach(page => page.classList.remove('active'));
    document.getElementById(pageId)?.classList.add('active');
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.dataset.page === pageId) {
            link.classList.add('active');
        }
    });
    window.scrollTo(0, 0);
}

navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const pageId = e.target.dataset.page;
        showPage(pageId);
    });
});

// --- FUNÇÕES PARA RENDERIZAR CONTEÚDO DINÂMICO ---
function formatNumber(num) {
    return num.toLocaleString('pt-BR');
}

function renderTables() {
    const fullTableBody = document.getElementById('full-table-body');
    if (!fullTableBody) return;
    fullTableBody.innerHTML = '';

    salesData.forEach(v => {
        let statusIndicator = '';
        if (v.pos === 1) {
            statusIndicator = '<i class="fas fa-crown text-yellow-500" title="Líder do Campeonato"></i>';
        } else if (v.pos === 2 || v.pos === 3) {
            statusIndicator = '<span class="w-3 h-3 bg-brand-blue rounded-full inline-block" title="Bom desempenho"></span>';
        } else if (v.pos >= 10) {
            statusIndicator = '<span class="w-3 h-3 bg-red-500 rounded-full inline-block" title="Zona de Risco"></span>';
        } else {
            statusIndicator = '<span class="w-3 h-3 bg-yellow-400 rounded-full inline-block" title="Zona de Alerta"></span>';
        }

        const crestClass = v.pos === 1 ? 'leader-crest' : '';
        fullTableBody.innerHTML += `
            <tr class="border-b hover:bg-gray-100">
                <td class="p-3 text-center font-bold">
                    <div class="flex items-center justify-center space-x-2"><span>${v.pos}</span>${statusIndicator}</div>
                </td>
                <td class="p-3 flex items-center space-x-3">
                    <div class="crest ${crestClass}">${v.initials}</div> <span>${v.name}</span>
                </td>
                <td class="p-3 text-center font-bold">${v.points}</td>
                <td class="p-3 text-center">${v.smm}</td>
                <td class="p-3 text-center">${formatNumber(v.vct)}</td>
                <td class="p-3 text-center">${v.anc}</td>
                <td class="p-3 text-center">${v.npca}</td>
                <td class="p-3 text-center">${v.prosp}</td>
                <td class="p-3 text-center">${v.erf}</td>
            </tr>
        `;
    });
}

function renderMonthlyTables() {
    const renderMonth = (data, tableBodyId) => {
        const tableBody = document.getElementById(tableBodyId);
        if (!tableBody) return;
        tableBody.innerHTML = '';
        data.forEach(v => {
            const crestClass = v.pos === 1 ? 'leader-crest' : '';
            tableBody.innerHTML += `
                <tr class="border-b hover:bg-gray-100">
                    <td class="p-3 text-center font-bold">${v.pos}</td>
                    <td class="p-3 flex items-center space-x-3">
                        <div class="crest ${crestClass}">${v.initials}</div> <span>${v.name}</span>
                    </td>
                    <td class="p-3 text-center font-bold">${v.points}</td>
                    <td class="p-3 text-center">${v.smm}</td>
                    <td class="p-3 text-center">${formatNumber(v.vct)}</td>
                    <td class="p-3 text-center">${v.anc}</td>
                    <td class="p-3 text-center">${v.npca}</td>
                    <td class="p-3 text-center">${v.prosp}</td>
                    <td class="p-3 text-center">${v.erf}</td>
                </tr>
            `;
        });
    };

    renderMonth(augustData, 'august-table-body');
    renderMonth(septemberData, 'september-table-body');
    renderMonth(octoberData, 'october-table-body');
    renderMonth(novemberData, 'november-table-body');
}

function renderScorers() {
    const topSellersList = document.getElementById('top-sellers-list');
    const topNewClientsList = document.getElementById('top-new-clients-list');
    const topVisitsList = document.getElementById('top-visits-list');
    if (!topSellersList || !topNewClientsList || !topVisitsList) return;

    topSellersList.innerHTML = '';
    topNewClientsList.innerHTML = '';
    topVisitsList.innerHTML = '';
    
    const createRankItem = (rank, name, value, unit = '') => `
        <div class="flex items-center bg-gray-100 p-2 rounded-md">
            <span class="font-bold text-lg w-8">${rank}.</span>
            <div class="flex-grow font-semibold">${name}</div>
            <div class="font-bold text-blue-600">${formatNumber(value)} ${unit}</div>
        </div>`;

    [...salesData].sort((a, b) => b.litrosVendidos - a.litrosVendidos).slice(0, 3)
    .forEach((v, i) => topSellersList.innerHTML += createRankItem(i + 1, v.name, v.litrosVendidos, 'L'));
    
    [...salesData].sort((a, b) => b.anc - a.anc).slice(0, 3)
        .forEach((v, i) => topNewClientsList.innerHTML += createRankItem(i + 1, v.name, v.anc));

    [...salesData].sort((a, b) => b.visits - a.visits).slice(0, 3)
        .forEach((v, i) => topVisitsList.innerHTML += createRankItem(i + 1, v.name, v.visits));
}

// --- INICIALIZAÇÃO DO SCRIPT ---
document.addEventListener('DOMContentLoaded', () => {
    showPage('home');
    renderTables();
    renderScorers();
    renderMonthlyTables();
});

// --- LÓGICA DO PRELOADER ---
window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    if (preloader) {
        preloader.classList.add('hidden');
        setTimeout(() => {
            preloader.style.display = 'none';
        }, 750);
    }
});

// --- LÓGICA DA ANIMAÇÃO DO JOGADOR ---
const playerAnimation = document.getElementById('animation-container');
if(playerAnimation) {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 200) {
            playerAnimation.style.opacity = '1';
        } else {
            playerAnimation.style.opacity = '0';
        }
    });
    playerAnimation.style.opacity = '0';
    playerAnimation.style.transition = 'opacity 0.5s ease-in-out';
}
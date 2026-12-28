// Palette taken from the TOURIFY Ramadan offer flyers (navy + gold + cream), plus the brand red for CTAs.
export const T = {
	navy: '#152A4E',
	navy2: '#0B1934',
	gold: '#D9B56B',
	goldLight: '#F3DFA6',
	cream: '#F8F2E4',
	red: '#ED2024',
	white: '#FFFFFF',
};
export const FONT = `'Cairo', sans-serif`;
export const FPS = 30;
export const PHONES = ['0550 35 34 40', '0671 74 25 29'];
export const ADDRESS = 'حي أولاد سيدي ابراهيم، بجانب بنك السلام (عمارات ملوكي) – المسيلة';

export const fmt = (n: number) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');

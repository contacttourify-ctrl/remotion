import React from 'react';
import {FONT, T} from './theme';
import {Crescent, InfoCard, KaabaIcon, Pill, PriceGrid, ROOMS, Words, CountUp, useIn} from './Primitives';
import {Cta} from './Cta';
import {Reel, Scene} from './Reel';

// Every number, hotel, date and airline below is copied from the two TOURIFY flyers (Ramadan 1448). Nothing added.

const FromPrice: React.FC<{value: number; delay: number}> = ({value, delay}) => {
	const s = useIn(delay);
	return (
		<div style={{direction: 'rtl', display: 'flex', alignItems: 'center', gap: 24, background: T.navy2, border: `3px solid ${T.gold}`, borderRadius: 999, padding: '14px 52px 24px', opacity: s, transform: `scale(${0.7 + 0.3 * s})`, fontFamily: FONT}}>
			<span style={{color: T.cream, fontSize: 48, fontWeight: 700}}>ابتداءً من</span>
			<CountUp value={value} delay={delay + 4} dur={18} size={104} color={T.goldLight} />
		</div>
	);
};

const RouteRow: React.FC<{delay: number; dates?: string}> = ({delay, dates}) => (
	<div style={{display: 'flex', gap: 20, direction: 'rtl', flexWrap: 'wrap', justifyContent: 'center', width: 980}}>
		<Pill delay={delay} bg={T.cream} size={44}>✈️ دخول المدينة</Pill>
		<Pill delay={delay + 5} bg={T.cream} size={44}>خروج جدة</Pill>
		{dates ? <Pill delay={delay + 10} size={44}>📅 {dates}</Pill> : null}
	</div>
);

const ProgramTag: React.FC<{n: number}> = ({n}) => (
	<div style={{fontFamily: FONT, direction: 'rtl', color: T.gold, fontSize: 46, fontWeight: 800, letterSpacing: 2}}>البرنامج {n} من 3</div>
);

// ---------- Reel A: VIP, late Ramadan ----------
export const VIP_SCENES: Scene[] = [
	{
		dur: 3,
		top: 330,
		node: (
			<>
				<KaabaIcon size={430} />
				<Words text="حاب تعيش أواخر رمضان" size={92} />
				<Words text="قدام الكعبة؟" size={128} color={T.goldLight} delay={10} glow />
			</>
		),
	},
	{
		dur: 3.6,
		top: 330,
		impact: true,
		node: (
			<>
				<Crescent size={170} />
				<Pill size={70}>👑 VIP · العرض المميز</Pill>
				<Words text="عمرة رمضان" size={150} delay={6} glow />
				<Words text="15 يوم · أواخر رمضان" size={78} color={T.goldLight} delay={14} />
				<FromPrice value={509000} delay={24} />
			</>
		),
	},
	{
		dur: 4.2,
		top: 360,
		node: (
			<>
				<Words text="الإقامة" size={90} color={T.goldLight} />
				<InfoCard label="فندق مكة المكرمة" title="الميقات أجياد" sub="250 متر عن الحرم" icon="hotel" delay={6} />
				<InfoCard label="فندق المدينة المنورة" title="معين طيبة" sub="المنطقة المركزية" icon="mosque" delay={16} />
				<RouteRow delay={26} />
			</>
		),
	},
	{
		dur: 4.2,
		top: 380,
		node: (
			<>
				<Words text="مع الخطوط الجوية التركية" size={70} color={T.goldLight} />
				<PriceGrid title="الخطوط التركية" sub="دخول المدينة · خروج جدة" rooms={ROOMS([509000, 559000, 669000, 879000])} delay={6} />
			</>
		),
	},
	{
		dur: 4.2,
		top: 380,
		node: (
			<>
				<Words text="ولا مع الخطوط الجوية السعودية" size={70} color={T.goldLight} />
				<PriceGrid title="الخطوط السعودية" sub="دخول المدينة · خروج جدة" rooms={ROOMS([549000, 599000, 709000, 919000])} delay={6} />
			</>
		),
	},
	{
		dur: 5.5,
		top: 330,
		impact: true,
		node: <Cta line="احجز بلاصتك درك" keyword={<>اكتب «VIP» في التعليقات</>} />,
	},
];

// ---------- Reel B: Ramadan 1448, 3 programs ----------
const ProgramHead: React.FC<{n: number; title: string; extra?: string; hotel: string; sub: string; dates?: string}> = ({n, title, extra, hotel, sub, dates}) => (
	<>
		<ProgramTag n={n} />
		<Words text={title} size={104} glow />
		{extra ? <Pill delay={10} size={54}>🕋 {extra}</Pill> : null}
		<InfoCard label="فندق مكة المكرمة" title={hotel} sub={sub} icon="hotel" delay={14} />
		<RouteRow delay={22} />
		{dates ? <div style={{fontFamily: FONT, direction: 'rtl', color: T.cream, fontSize: 46, fontWeight: 700, textAlign: 'center', width: 960}}>{dates}</div> : null}
	</>
);

export const R1448_SCENES: Scene[] = [
	{
		dur: 3,
		top: 330,
		node: (
			<>
				<Crescent size={200} />
				<Words text="عمرة رمضان 1448 هـ" size={112} glow />
				<Words text="3 برامج… واش اللي يناسبك؟" size={84} color={T.goldLight} delay={12} />
				<FromPrice value={259000} delay={26} />
			</>
		),
	},
	{
		dur: 3.6,
		top: 330,
		impact: true,
		node: <ProgramHead n={1} title="15 يوماً · أوائل رمضان" extra="عمرتان في رحلة واحدة" hotel="روعة الشموخ" sub="700 متر عن الحرم" />,
	},
	{
		dur: 6,
		top: 300,
		node: (
			<div style={{zoom: 0.84, display: 'flex', flexDirection: 'column', gap: 40, marginTop: 70}}>
				<PriceGrid title="التركية" sub="03 رمضان ← 19 رمضان" rooms={ROOMS([259000, 279000, 295000, 345000])} delay={0} />
				<PriceGrid title="السعودية" sub="25 شعبان ← 11 رمضان" rooms={ROOMS([279000, 299000, 315000, 365000])} delay={22} />
			</div>
		),
	},
	{
		dur: 3.6,
		top: 330,
		impact: true,
		node: (
			<>
				<ProgramTag n={2} />
				<Words text="شهر رمضان أو أكثر" size={110} glow />
				<Pill delay={10} size={54}>✈️ الخطوط الجوية التركية</Pill>
				<InfoCard label="فندق مكة المكرمة" title="ماسة ذاخر" sub="2500 متر مع توفير النقل" icon="hotel" delay={14} />
				<InfoCard label="ولا فندق" title="الصافات" sub="1200 متر عن الحرم" icon="hotel" delay={22} />
			</>
		),
	},
	{
		dur: 6,
		top: 300,
		node: (
			<div style={{zoom: 0.84, display: 'flex', flexDirection: 'column', gap: 40, marginTop: 70}}>
				<PriceGrid title="ماسة ذاخر" sub="2500 م + النقل" rooms={ROOMS([299000, 319000, 359000, 429000])} delay={0} />
				<PriceGrid title="الصافات" sub="1200 م عن الحرم" rooms={ROOMS([359000, 399000, 469000, 589000])} delay={22} />
			</div>
		),
	},
	{
		dur: 3.4,
		top: 330,
		impact: true,
		node: <ProgramHead n={3} title="15 يوماً · أواخر رمضان" hotel="روعة الشموخ" sub="700 متر عن الحرم" />,
	},
	{
		dur: 6,
		top: 300,
		node: (
			<div style={{zoom: 0.84, display: 'flex', flexDirection: 'column', gap: 40, marginTop: 70}}>
				<PriceGrid title="التركية" sub="دخول المدينة · خروج جدة" rooms={ROOMS([379000, 409000, 459000, 579000])} delay={0} />
				<PriceGrid title="السعودية" sub="دخول المدينة · خروج جدة" rooms={ROOMS([419000, 449000, 499000, 619000])} delay={22} />
			</div>
		),
	},
	{
		dur: 4.2,
		top: 380,
		node: (
			<>
				<Words text="في جميع البرامج" size={90} color={T.goldLight} />
				<InfoCard label="الإقامة في المدينة المنورة" title="معين طيبة" sub="المنطقة المركزية" icon="mosque" delay={6} />
				<InfoCard label="🎁 هدية من الوكالة" title="إفطار رمضان" sub="لنزلاء الصافات · 01 إلى 25 رمضان" icon="gift" delay={16} />
			</>
		),
	},
	{
		dur: 5.5,
		top: 330,
		impact: true,
		node: <Cta line="واش البرنامج اللي يناسبك؟" keyword={<>اكتب 1 ولا 2 ولا 3 في التعليقات</>} />,
	},
];

export const UmrahVipReel: React.FC = () => <Reel scenes={VIP_SCENES} />;
export const Umrah1448Reel: React.FC = () => <Reel scenes={R1448_SCENES} />;

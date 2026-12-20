// Reel 01 timeline. All times are in SECONDS on the voice-over clock (0 = first word).
// When the final voice-over replaces the temporary guide voice, update VO_FILE, VO_DURATION
// and the start/end of each line (run scripts/align.py to get them automatically).

export const FPS = 30;
export const VO_FILE = 'audio/vo_guide_TEMP.wav';
export const VO_OFFSET = 0.3; // silence before the first word
export const VO_DURATION = 32.36;
export const END_CARD = 3.4; // seconds after the last word
export const TOTAL_SECONDS = VO_OFFSET + VO_DURATION + END_CARD;

// The approved script, word for word (used for subtitles and SCRIPT.txt).
export const SCRIPT_LINES: {text: string; start: number; end: number}[] = [
	{text: 'تخيل تكون واقف قدام الكعبة وتشوفها بعينيك لأول مرة!', start: 0.0, end: 5.74},
	{text: 'اللحظة اللي كنت تحلم بيها وتستنى فيها من زمان.', start: 6.09, end: 10.86},
	{text: 'دعوة من قلبك، ودموع فرحة، وراحة ما تتوصفش.', start: 11.21, end: 16.34},
	{text: 'ممكن هذي تكون السنة اللي يتحقق فيها هذا الحلم!', start: 16.69, end: 21.44},
	{text: 'مع TOURIFY، اكتشف برامج العمرة واختار الرحلة اللي تناسبك.', start: 21.79, end: 27.87},
	{text: 'راسلنا درك وخلي أول خطوة تبدأ من هنا!', start: 28.22, end: 32.36},
];

// On-screen kinetic text, split into short chunks synced to the spoken words.
// highlight = one of the key phrases that gets emphasis.
export const CAPTIONS: {text: string; start: number; end: number; highlight?: boolean}[] = [
	{text: 'تخيل تكون واقف', start: 0.0, end: 1.72},
	{text: 'قدام الكعبة', start: 1.72, end: 2.94, highlight: true},
	{text: 'وتشوفها بعينيك', start: 2.94, end: 4.92},
	{text: 'لأول مرة', start: 4.92, end: 6.05, highlight: true},
	{text: 'اللحظة اللي كنت تحلم بيها', start: 6.09, end: 8.88},
	{text: 'وتستنى فيها من زمان', start: 8.88, end: 11.15},
	{text: 'دعوة من قلبك', start: 11.21, end: 13.02},
	{text: 'ودموع فرحة', start: 13.02, end: 14.44},
	{text: 'وراحة ما تتوصفش', start: 14.44, end: 16.6},
	{text: 'ممكن هذي تكون السنة', start: 16.69, end: 19.24},
	{text: 'يتحقق فيها هذا الحلم', start: 19.24, end: 21.7, highlight: true},
	{text: 'مع TOURIFY', start: 21.79, end: 23.26},
	{text: 'اكتشف برامج العمرة', start: 23.26, end: 25.38, highlight: true},
	{text: 'واختار الرحلة اللي تناسبك', start: 25.38, end: 28.15},
	{text: 'راسلنا درك', start: 28.22, end: 29.38, highlight: true},
	{text: 'وخلي أول خطوة تبدأ من هنا', start: 29.38, end: 32.36},
];

// Shots. `slot` is the file name expected in public/footage/ (any of .mp4/.mov/.jpg/.png).
// Real footage is always preferred. `need` describes the REAL shot to place there.
export type Shot = {
	slot: string;
	start: number;
	end: number;
	need: string;
	motion: 'push-in' | 'pull-out' | 'pan-left' | 'pan-right' | 'drift-up';
	transitionIn: 'cut' | 'fade' | 'circle-mask' | 'wipe-up' | 'flash';
};

export const SHOTS: Shot[] = [
	{slot: 's01_kaaba_hook', start: -0.3, end: 2.94, need: 'الكعبة — لقطة قوية مباشرة (قريبة أو متوسطة)', motion: 'push-in', transitionIn: 'cut'},
	{slot: 's02_tawaf', start: 2.94, end: 6.09, need: 'الطواف حول الكعبة — لقطة واسعة من الأعلى', motion: 'pull-out', transitionIn: 'flash'},
	{slot: 's03_haram_wide', start: 6.09, end: 8.88, need: 'صحن الحرم المكي — حركة كاميرا بطيئة', motion: 'pan-left', transitionIn: 'fade'},
	{slot: 's04_haram_detail', start: 8.88, end: 11.21, need: 'تفاصيل الحرم: أبواب، أعمدة، مآذن', motion: 'drift-up', transitionIn: 'fade'},
	{slot: 's05_dua_hands', start: 11.21, end: 13.02, need: 'يدان مرفوعتان بالدعاء — قريبة (بدون إظهار الوجه أو بموافقة)', motion: 'push-in', transitionIn: 'circle-mask'},
	{slot: 's06_pilgrims_close', start: 13.02, end: 14.44, need: 'معتمرون بلباس الإحرام — لقطة مؤثرة قريبة', motion: 'pan-right', transitionIn: 'fade'},
	{slot: 's07_peace', start: 14.44, end: 16.69, need: 'لحظة سكينة: معتمر جالس أمام الكعبة', motion: 'push-in', transitionIn: 'fade'},
	{slot: 's08_sky_minarets', start: 16.69, end: 19.24, need: 'السماء ومآذن الحرم وقت الغروب أو الفجر', motion: 'drift-up', transitionIn: 'wipe-up'},
	{slot: 's09_nabawi', start: 19.24, end: 21.79, need: 'المسجد النبوي — القبة الخضراء أو المظلات', motion: 'pull-out', transitionIn: 'fade'},
	{slot: 's10_journey', start: 21.79, end: 25.38, need: 'الرحلة: الطائرة، المطار، أو المعتمرين مع الوكالة', motion: 'pan-left', transitionIn: 'flash'},
	{slot: 's11_hotel_or_kaaba', start: 25.38, end: 28.22, need: 'الفندق المطل على الحرم، أو الكعبة ليلاً', motion: 'push-in', transitionIn: 'fade'},
	{slot: 's12_cta_kaaba', start: 28.22, end: 40, need: 'الكعبة أو الحرم — لقطة جميلة هادئة للخاتمة', motion: 'pull-out', transitionIn: 'circle-mask'},
];

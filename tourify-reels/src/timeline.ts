// Reel 01 timeline. All times are in SECONDS on the voice-over clock (0 = first word).
// When the final voice-over replaces the temporary guide voice, update VO_FILE, VO_DURATION
// and the start/end of each line (run scripts/align.py to get them automatically).

export const FPS = 30;
export const VO_FILE = 'audio/vo_reel01_final.wav'; // ElevenLabs voice-over provided by TOURIFY
export const VO_OFFSET = 0.3; // silence before the first word
export const VO_DURATION = 25.3;
export const END_CARD = 3.4; // seconds after the last word
export const TOTAL_SECONDS = VO_OFFSET + VO_DURATION + END_CARD;

// The approved script, word for word (used for subtitles and SCRIPT.txt).
export const SCRIPT_LINES: {text: string; start: number; end: number}[] = [
	{text: 'تخيل تكون واقف قدام الكعبة وتشوفها بعينيك لأول مرة!', start: 0.0, end: 5.05},
	{text: 'اللحظة اللي كنت تحلم بيها وتستنى فيها من زمان.', start: 5.63, end: 9.23},
	{text: 'دعوة من قلبك، ودموع فرحة، وراحة ما تتوصفش.', start: 9.81, end: 13.78},
	{text: 'ممكن هذي تكون السنة اللي يتحقق فيها هذا الحلم!', start: 14.22, end: 17.09},
	{text: 'مع TOURIFY، اكتشف برامج العمرة واختار الرحلة اللي تناسبك.', start: 17.53, end: 21.81},
	{text: 'راسلنا درك وخلي أول خطوة تبدأ من هنا!', start: 22.16, end: 25.25},
];

// On-screen kinetic text, split into short chunks synced to the spoken words.
// highlight = one of the key phrases that gets emphasis.
export const CAPTIONS: {text: string; start: number; end: number; highlight?: boolean}[] = [
	{text: 'تخيل تكون واقف', start: 0.0, end: 1.68},
	{text: 'قدام الكعبة', start: 1.68, end: 2.95, highlight: true},
	{text: 'وتشوفها بعينيك', start: 2.95, end: 4.07},
	{text: 'لأول مرة', start: 4.07, end: 5.55, highlight: true},
	{text: 'اللحظة اللي كنت تحلم بيها', start: 5.63, end: 7.68},
	{text: 'وتستنى فيها من زمان', start: 7.73, end: 9.75},
	{text: 'دعوة من قلبك', start: 9.81, end: 11.25},
	{text: 'ودموع فرحة', start: 11.29, end: 12.48},
	{text: 'وراحة ما تتوصفش', start: 12.51, end: 14.15},
	{text: 'ممكن هذي تكون السنة اللي', start: 14.22, end: 15.66},
	{text: 'يتحقق فيها هذا الحلم', start: 15.66, end: 17.45, highlight: true},
	{text: 'مع TOURIFY', start: 17.53, end: 18.5},
	{text: 'اكتشف برامج العمرة', start: 18.5, end: 20.15, highlight: true},
	{text: 'واختار الرحلة اللي تناسبك', start: 20.2, end: 22.1},
	{text: 'راسلنا درك', start: 22.16, end: 23.25, highlight: true},
	{text: 'وخلي أول خطوة تبدأ من هنا', start: 23.27, end: 25.3},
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
	{slot: 's01_kaaba_hook', start: -0.3, end: 2.95, need: 'الكعبة — لقطة قوية مباشرة (قريبة أو متوسطة)', motion: 'push-in', transitionIn: 'cut'},
	{slot: 's02_tawaf', start: 2.95, end: 5.6, need: 'الطواف حول الكعبة — لقطة واسعة من الأعلى', motion: 'pull-out', transitionIn: 'flash'},
	{slot: 's03_haram_wide', start: 5.6, end: 7.7, need: 'صحن الحرم المكي — حركة كاميرا بطيئة', motion: 'pan-left', transitionIn: 'fade'},
	{slot: 's04_haram_detail', start: 7.7, end: 9.8, need: 'تفاصيل الحرم: أبواب، أعمدة، مآذن', motion: 'drift-up', transitionIn: 'fade'},
	{slot: 's05_dua_hands', start: 9.8, end: 11.25, need: 'يدان مرفوعتان بالدعاء — قريبة (بدون إظهار الوجه أو بموافقة)', motion: 'push-in', transitionIn: 'circle-mask'},
	{slot: 's06_pilgrims_close', start: 11.25, end: 12.5, need: 'معتمرون بلباس الإحرام — لقطة مؤثرة قريبة', motion: 'pan-right', transitionIn: 'fade'},
	{slot: 's07_peace', start: 12.5, end: 14.2, need: 'لحظة سكينة: معتمر جالس أمام الكعبة', motion: 'push-in', transitionIn: 'fade'},
	{slot: 's08_sky_minarets', start: 14.2, end: 15.66, need: 'السماء ومآذن الحرم وقت الغروب أو الفجر', motion: 'drift-up', transitionIn: 'wipe-up'},
	{slot: 's09_nabawi', start: 15.66, end: 17.5, need: 'المسجد النبوي — القبة الخضراء أو المظلات', motion: 'pull-out', transitionIn: 'fade'},
	{slot: 's10_journey', start: 17.5, end: 20.15, need: 'الرحلة: الطائرة، المطار، أو المعتمرين مع الوكالة', motion: 'pan-left', transitionIn: 'flash'},
	{slot: 's11_hotel_or_kaaba', start: 20.15, end: 22.15, need: 'الفندق المطل على الحرم، أو الكعبة ليلاً', motion: 'push-in', transitionIn: 'fade'},
	{slot: 's12_cta_kaaba', start: 22.15, end: 40, need: 'الكعبة أو الحرم — لقطة جميلة هادئة للخاتمة', motion: 'pull-out', transitionIn: 'circle-mask'},
];

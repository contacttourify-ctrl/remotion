# TOURIFY Reels – مشروع المونتاج القابل للتعديل (Remotion)

الريل الأول: `UmrahReel01`، بمقاس 1080×1920 و30fps وصيغة H.264/AAC.

## المحتوى
- `src/timeline.ts`: السكريبت، توقيت كل جملة، النصوص المتحركة، وقائمة اللقطات (12 مكان للقطات، مع وصف اللقطة الحقيقية المطلوبة لكل واحد).
- `src/brand.ts`: ألوان TOURIFY والشعار.
- `src/components/`: المشاهد وحركة الكاميرا، تصحيح الألوان، النص المتحرك، شاشة الختام، والمزج الصوتي (الموسيقى تنخفض تلقائياً تحت الصوت وترتفع في الوقفات).
- `public/audio/`: الصوت المؤقت، والموسيقى والمؤثرات الأصلية (مولدة برمجياً، فهي حرة للاستعمال التجاري).
- `public/fonts/`: خط Cairo (رخصة OFL، مجاني تجارياً). ثبّته على الجهاز قبل الرندر.

## إضافة المواد الحقيقية
1. **اللقطات**: ضع كل لقطة في `public/footage/` باسم مكانها، مثلاً `s01_kaaba_hook.mp4` (أسماء الأماكن موجودة في `SHOTS` داخل `timeline.ts`). ثم شغّل: `node scripts/scan-footage.mjs`
2. **التعليق الصوتي النهائي**: ضعه في `public/audio/`، وعدّل `VO_FILE` و`VO_DURATION` وتوقيتات الجمل في `timeline.ts`. للحصول على التوقيتات: `python3 scripts/align.py public/audio/<file>`
3. **الشعار الأصلي**: ضعه في `public/brand/logo.png`، واكتب `LOGO_FILE: 'brand/logo.png'` في `brand.ts`، وحدّث أكواد الألوان من الشعار.
4. **موسيقى مرخصة** (اختياري): استبدل `public/audio/music_ambient_original.wav` بنفس الاسم.

## الرندر
```
npm install
npx remotion studio                     # معاينة وتعديل
npx remotion render UmrahReel01 out/raw.mp4 --codec=h264 --audio-codec=aac --audio-bitrate=320k --crf=16 --props='{"showSlotLabels":false}'
scripts/master.sh out/raw.mp4 out/TOURIFY_UMRAH_REEL_01_FINAL.mp4   # ضبط مستوى الصوت على -14 LUFS
node scripts/make-srt.mjs out/TOURIFY_UMRAH_REEL_01_SUBTITLES.srt
```
`showSlotLabels:false` يخفي لافتات «لقطة حقيقية مطلوبة». استعمله فقط بعد ما تتعبى كل الأماكن.

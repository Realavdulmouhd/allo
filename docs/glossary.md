# Glossary

One term, one translation, everywhere in the app. Change a term here first, then in the locale files.

Status: **approved** (the owner approved it), **sourced** (taken from the source named), **needs review** (the owner has not checked it yet). Every Hausa term needs review until the owner approves it.

Sources:

- **KFGQPC**: the King Fahd Complex print of the Madani mushaf, for Quran structure words.
- **Quran.com**: the Arabic interface strings in `locales/ar/*.json` of github.com/quran/quran.com-frontend-next, used as a terminology reference only.
- **System**: the Arabic wording Android and iOS use for the same action.
- **Not checked**: no outside source was checked yet.

The `hausa-terms` test reads the Hausa column: if a Hausa term has ɓ, ɗ, ƙ or ƴ, no Hausa string may spell it with b, d, k or y instead.

## Quran

| English      | Arabic        | Hausa         | Arabic source     | Hausa source | Status       |
| ------------ | ------------- | ------------- | ----------------- | ------------ | ------------ |
| Quran        | القرآن الكريم | Alƙur'ani     | KFGQPC            | not checked  | needs review |
| mushaf       | المصحف        | Mushafi       | KFGQPC            | not checked  | needs review |
| surah        | السورة        | Sura          | KFGQPC            | not checked  | needs review |
| ayah         | الآية         | Aya           | KFGQPC            | not checked  | needs review |
| juz          | الجزء         | Juz'i         | KFGQPC            | not checked  | needs review |
| hizb         | الحزب         | Hizbi         | KFGQPC            | not checked  | needs review |
| quarter hizb | ربع الحزب     | Rubu'in hizbi | KFGQPC            | not checked  | needs review |
| sajdah       | السجدة        | Sujada        | KFGQPC            | not checked  | needs review |
| Meccan       | مكية          | Makkiya       | KFGQPC            | not checked  | needs review |
| Medinan      | مدنية         | Madaniya      | KFGQPC            | not checked  | needs review |
| page         | الصفحة        | Shafi         | KFGQPC            | not checked  | needs review |
| reciter      | القارئ        | Mai karatu    | Quran.com reciter | not checked  | needs review |
| sheikh       | الشيخ         | Sheikh        | not checked       | not checked  | needs review |
| hifz         | الحفظ         | Haddace       | not checked       | not checked  | needs review |
| tafsir       | التفسير       | Tafsiri       | Quran.com         | not checked  | needs review |
| tajweed      | التجويد       | Tajwidi       | not checked       | not checked  | needs review |

## Interface

| English                                    | Arabic                                                      | Hausa                                                                          | Arabic source                     | Hausa source | Status            |
| ------------------------------------------ | ----------------------------------------------------------- | ------------------------------------------------------------------------------ | --------------------------------- | ------------ | ----------------- |
| Allo, in your pocket                       | لوحك في جيبك                                                | Allonku, a aljihunku.                                                          | owner                             | not checked  | approved (Arabic) |
| Continue reading                           | تابع القراءة                                                | Ci gaba da karatu                                                              | Quran.com continue-read           | not checked  | sourced           |
| Start reading                              | ابدأ القراءة                                                | Fara karatu                                                                    | not checked                       | not checked  | needs review      |
| Settings                                   | الإعدادات                                                   | Saituna                                                                        | Quran.com, system                 | not checked  | sourced           |
| Open settings                              | فتح الإعدادات                                               | Buɗe saituna                                                                   | system                            | not checked  | sourced           |
| Language                                   | اللغة                                                       | Harshe                                                                         | Quran.com                         | not checked  | sourced           |
| Theme                                      | المظهر                                                      | Salo                                                                           | Quran.com theme                   | not checked  | sourced           |
| Automatic                                  | تلقائي                                                      | Na atomatik                                                                    | Quran.com themes.auto             | not checked  | sourced           |
| Light                                      | فاتح                                                        | Haske                                                                          | Quran.com themes.light            | not checked  | sourced           |
| Paper                                      | ورقي                                                        | Takarda                                                                        | not checked                       | not checked  | needs review      |
| Dark                                       | داكن                                                        | Duhu                                                                           | Quran.com themes.dark             | not checked  | sourced           |
| Black                                      | أسود                                                        | Baƙi ƙirin                                                                     | not checked                       | not checked  | needs review      |
| Restart the app?                           | إعادة تشغيل التطبيق؟                                        | A sake buɗe Allo?                                                              | system                            | not checked  | sourced           |
| Restart                                    | إعادة التشغيل                                               | Sake buɗewa                                                                    | system                            | not checked  | sourced           |
| Cancel                                     | إلغاء                                                       | Soke                                                                           | Quran.com, system                 | not checked  | sourced           |
| Back                                       | رجوع                                                        | Koma baya                                                                      | system                            | not checked  | sourced           |
| Search for a surah                         | ابحث عن سورة                                                | Nemi sura                                                                      | Quran.com sidebar.search-surah    | not checked  | sourced           |
| Playback speed                             | سرعة التشغيل                                                | Saurin sauti                                                                   | Quran.com                         | not checked  | sourced           |
| Repeat settings                            | إعدادات التكرار                                             | Saitunan maimaitawa                                                            | Quran.com                         | not checked  | sourced           |
| Voice search                               | البحث بالصوت                                                | Nema da murya                                                                  | Quran.com                         | not checked  | sourced           |
| Word by word                               | الترجمة كلمة بكلمة                                          | Fassara kalma bayan kalma                                                      | Quran.com wbw-translation         | not checked  | sourced           |
| Touch feedback                             | الاهتزاز عند اللمس                                          | Girgiza idan an taɓa                                                           | not checked                       | not checked  | needs review      |
| Mushaf, Hifz, Listen, Progress (tabs)      | المصحف، الحفظ، الاستماع، تقدمي                              | Mushafi, Haddace, Saurara, Ci gaba                                             | not checked                       | not checked  | needs review      |
| Assalamu alaikum (greeting)                | السلام عليكم                                                | Assalamu alaikum                                                               | not checked                       | not checked  | needs review      |
| Days in a row                              | أيام متتالية                                                | Kwanaki a jere                                                                 | Quran.com reading-progress-streak | not checked  | sourced (Arabic)  |
| Read one page today to start               | اقرأ صفحة اليوم لتبدأ                                       | Ku karanta shafi ɗaya yau don farawa                                           | not checked                       | not checked  | needs review      |
| Saturday … Friday                          | السبت … الجمعة                                              | Asabar … Juma'a                                                                | system                            | not checked  | sourced (Arabic)  |
| Recitation (group)                         | التلاوة                                                     | Karatu                                                                         | not checked                       | not checked  | needs review      |
| Listening (group)                          | الاستماع                                                    | Saurare                                                                        | not checked                       | not checked  | needs review      |
| Quran appearance (group)                   | عرض المصحف                                                  | Kamannin Alƙur'ani                                                             | not checked                       | not checked  | needs review      |
| Appearance (group)                         | الواجهة                                                     | Kamanni                                                                        | not checked                       | not checked  | needs review      |
| Downloads                                  | التنزيلات                                                   | Saukewa                                                                        | system                            | not checked  | needs review      |
| Privacy and about (group)                  | الخصوصية وعن التطبيق                                        | Sirri da bayani                                                                | not checked                       | not checked  | needs review      |
| Privacy                                    | الخصوصية                                                    | Sirri                                                                          | system                            | not checked  | needs review      |
| Mistake feedback                           | التنبيه على الخطأ                                           | Sanarwar kuskure                                                               | not checked                       | not checked  | needs review      |
| Vibration, Sound, Sound and vibration, Off | اهتزاز، صوت، صوت واهتزاز، إيقاف                             | Girgiza, Sauti, Sauti da girgiza, A kashe                                      | system                            | not checked  | needs review      |
| Recitation mode                            | طريقة التلاوة                                               | Yanayin karatu                                                                 | not checked                       | not checked  | needs review      |
| Hide ayahs                                 | إخفاء الآيات                                                | Ɓoye ayoyi                                                                     | not checked                       | not checked  | needs review      |
| Repeat                                     | التكرار                                                     | Maimaitawa                                                                     | Quran.com                         | not checked  | needs review      |
| Mushaf layout                              | نوع المصحف                                                  | Tsarin Mushafi                                                                 | not checked                       | not checked  | needs review      |
| Tajweed colours                            | ألوان التجويد                                               | Launukan tajwidi                                                               | not checked                       | not checked  | needs review      |
| Font size                                  | حجم الخط                                                    | Girman rubutu                                                                  | Quran.com, system                 | not checked  | needs review      |
| Recitations (downloads)                    | التلاوات                                                    | Karatuttuka                                                                    | not checked                       | not checked  | needs review      |
| Page fonts                                 | خطوط الصفحات                                                | Rubutun shafuka                                                                | not checked                       | not checked  | needs review      |
| Translations                               | الترجمات                                                    | Fassarori                                                                      | Quran.com                         | not checked  | needs review      |
| Microphone reason                          | يستمع التطبيق على هاتفك ليتابع تلاوتك. صوتك لا يغادر جهازك. | Allo yana saurare a wayarku don bin karatunku. Muryarku ba ta barin na'urarku. | owner (English)                   | not checked  | needs review      |

## Quran.com lines not to copy

These Quran.com strings read as machine translation. Do not use them: "اللعب من الكلمات", "ضوء" for light, "بني داكن" for sepia.

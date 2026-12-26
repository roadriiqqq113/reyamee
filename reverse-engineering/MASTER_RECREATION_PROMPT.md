# MASTER RECREATION PROMPT — Reyam Arabic Christmas Gift Website

Build the website described below exactly from this specification. Do not consult or assume knowledge of the original repository. Recreate the existing application; do not redesign it.

## 1. Project identity and objective

Create a responsive, Arabic-first RTL personal gift website titled “لأنج ريام — كريسماس ورأس السنة ٢٠٢٧”. It is a gift for Reyam (ريام), with a Baghdadi Arabic affectionate voice and eight pages:

1. The dedication/index page.
2. The Person You Are — “ريام مثل ما أعرفها”.
3. Because You're Reyam — “لأنج ريام”.
4. Letters for You — “رسايل إلج”.
5. Open When — “افتحيها من تحتاجينها”.
6. All Things Ahead — “كل اللي جاي بـ مستقبلج”.
7. Little Keepsakes — “تذكارات صغيرونة”.
8. Main Letter — “الرسالة الرئيسية”.

The result must preserve the intimate editorial character: deep emerald, warm ivory, antique gold, crimson accents, Arabic book-like typography, wax seals, envelopes, paper grain, festive seasonal ornaments and a central Christmas spruce.

## 2. Required fidelity and preservation principles

- Base document language: Arabic; document direction: RTL.
- Preserve all exact Arabic copy below and every heading, trigger, signature and label.
- Preserve route and navigation behavior.
- Preserve the exact default and Christmas palettes.
- Preserve the procedural hero tree and all animation timings.
- Preserve the central index composition over a fixed 2D/3D Christmas landscape.
- Do not invent unrelated products, accounts, dashboards or backend functionality.
- The reply in the Main Letter is local-only. It must never transmit or persist remotely.
- External fonts are preferred but must degrade to system serif/sans-serif.
- The three MP3 files are bundled and licensed local assets.
- Preserve exact asset paths when copying the original application assets:
  - `public/audio/christmas/silent-night.mp3`
  - `public/audio/christmas/o-christmas-tree.mp3`
  - `public/audio/christmas/carol-of-the-bells.mp3`
  - `public/models/spruce-tree.glb` (optional reference; not required for active hero)

## 3. Complete website structure

The app has no server-side router. Use a hash route:

- No hash or unknown hash: dedication.
- `#person`
- `#because`
- `#letters`
- `#openwhen`
- `#ahead`
- `#keepsakes`
- `#mainletter`

On navigation:

1. Lock transition state.
2. GSAP fade a fixed emerald overlay to opacity 1 over 450 ms with `power2.in`.
3. Set route and hash.
4. Scroll to top instantly.
5. Fade overlay out after 150 ms, over 450 ms with `power2.out`.
6. Clear transition state.

For `prefers-reduced-motion: reduce`, route fade durations are 10 ms.

The fixed overlay is z-index 60, has pointer-events none and emerald-deep background.

## 4. Page-by-page composition

### Page 1 — Dedication

Create a full viewport with fixed deep-emerald-to-green gradient:

- Default: `#0e4434` -> `#17523f` -> `#26684d` -> `#35785a`.
- Christmas: `#0d2620` -> `#123a2c` -> `#1d4a37` -> `#2a5a43`.

Add:

- 26 deterministic sparse twinkling star dots.
- 30 CSS snowflakes in normal mode or 30 with 1.0 season intensity in Christmas mode.
- Three horizontal SVG snow-hill silhouettes.
- Six hanging ornaments with strings along the top, visible only in Christmas mode.
- A fixed central WebGL canvas from top 14vh through height 64vh.
- A soft radial gold glow behind the tree.

Hero text:

- Latin kicker: `Christmas & New Year 2027`
- Gold separator ornament: `✦`
- Main title: `لأنج ريام`
- Subtitle: `سويت هالمكان الصغير إلج يا ريومة وجمعت بيه شوية أشياء وكلام من قلبي — كريسماس ورأس سنة ٢٠٢٧`

Under the hero:

- A gold rule and text `أقسام الهدية · Contents`.
- 2-column card grid mobile, 3-column `sm`, 4-column `lg`.
- Seven section cards plus? The visible actual page contains seven `SECTIONS` entries 02-08. Dedication route is not included in that grid.
- Exact cards:
  - `٠٢` — `الشخص اللي إنتِ عليه` — `The Person You Are`
  - `٠٣` — `لأنج ريام` — `Because You're Reyam`
  - `٠٤` — `رسايل إلج` — `Letters for You`
  - `٠٥` — `افتحيها من...` — `Open When...`
  - `٠٦` — `كل الحلو اللي ينتظرج` — `All The Things Ahead`
  - `٠٧` — `أشياء صغيرة تبقى` — `Little Keepsakes`
  - `٠٨` — `رسالتي إلج` — `The Main Letter`
- Footer: `ابدي من أي قسم يعجبج وخذي راحتج بالتصفح يا ريومة — وعسا ٢٠٢٧ سنة حلوة عليج`.

The card hover raises 4 px and reveals a left-facing move arrow.

### Page 2 — Person

Header:

- Number `٠٢`
- English `The Person You Are`
- Title `ريام مثل ما أعرفها`
- Intro: `أكو شغلات بشخصيتج يمكن إنتي ما تنتبهين إلها مثل ما ينتبه إلها غيرج وأكو تفاصيل صغيرة يمكن بالنسبة إلج عادية بس أني أشوف بيها شي مميز فحبيت أكتب لج عن بعض الأشياء اللي أحبها وأعتز بيها بشخصيتج`

Create three lead editorial spreads for:

- `شخصيتج`
- `طريقة تفكيرج`
- `قوتج وثباتج`

Use exact text:

**شخصيتج:** أكثر شي يعجبني بيج إنج إنتِ نفسج وما تحاولين تصيرين نسخة من أحد حتى تكسبين إعجاب الناس. عندج طريقتج بالحچي وبالتفكير وبالتعامل ويا الأشياء وحتى بالتفاصيل الصغيرة اللي يمكن إنتِ ما تنتبهين إلها. مو كل مرة أعرف أوصف شنو المختلف بيج بالضبط بس أعرف إنج مو شخص ينشبه بغيره بسهولة. بيج شي خاص بيج وأتمنى لا يجي يوم تحسين بيه إن عليج تغيّرينه حتى تناسبين أحد.

**طريقة تفكيرج:** أحب شلون تفكرين وشلون توصلين للأشياء بطريقتج. مرات تنظرين للموضوع من جهة ما تخطر ببالي أصلاً ومرات تسألين عن تفصيلة محد منتبه إلها. مو شرط أتفق وياج بكل مرة ولا شرط أفهم قصدج من أول حچي بس هذا بالضبط اللي يخليني أحب سوالفنا وأحب أسمع شنو يدور ببالج. عقلج مو مجرد صفة حلوة أحچي عنها، هو جزء أساسي من الشخص اللي إنتِ عليه.

Quote: وأني من الناس اللي تحب تسمعج وتحاول تفهم شلون وصلتي لهالفكرة.

**قوتج وثباتج:** أشوف قوتج مو بالصوت العالي ولا بأنج لازم تبينين قوية بكل وقت. قوتج تبين من تعرفين شتريدين ومن تكونين واضحة بموقفج ومن ما تتنازلين عن الشي اللي مقتنعة بيه بس حتى ترضين غيرج. وعاجبني إن عندج حدودج وإنج تعرفين ترفضين الشي اللي ما يناسبج. وبنفس الوقت أتمنى تتذكرين إن مو لازم تتحملين كلشي وحدج حتى تثبتين إنج قوية.

Then four masonry cards:

- `طيبتج`: `طيبتج من الأشياء اللي تبين بالتفاصيل مو بالكلام الكبير. بطريقة سؤالج وباهتمامج وبالمواقف اللي يمكن تمر عليج عادية بس تبقى ببال الشخص المقابل. أحب إن الطيبة موجودة بيج من غير استعراض ومن غير ما تحتاجين كل مرة تلفتين نظر أحد إلها. وأتمنى الناس تعرف قيمة هالشي وما تتعامل وياه كأنه أمر مضمون.`
- `صراحتج ووضوحج`: `أرتاح وياج لأن الحچي وياج واضح. من يعجبج شي تبينين ومن ما يعجبج هم تبينين وما أحس لازم أقعد أخمّن شنو تقصدين أو أفسر كل كلمة. يمكن الصراحة مرات مو أسهل شي بس أفضل ألف مرة من المجاملة اللي ما إلها معنى. وأني أقدّر هالصفة بيج وأحب إنج ما تتخلين عن وضوحج حتى ترضين الكل.`
- `ضحكتج`: `ضحكتج من التفاصيل اللي أحبها بيج صدگ. مو لأن لازم كل يوم تكونين تضحكين ولا لأن الضحكة تحل كلشي بس لأن ضحكتج إلها طابع أعرفه وأفرح من أسمعه. مرات مجرد أشوفج مبسوطة أو أقرأ حچي منج وأعرف إنج تضحكين أبتسم من غير ما أحس. أتمنى تبقى عندج أسباب هواية تضحكين من قلبج مو مجاملة لأحد.`
- `قدرتج على الاستمرار`: `أعرف إن مو كل الأيام كانت سهلة عليج وإن أكو أشياء مريتي بيها ما تنحچي بكلمتين. واللي يعجبني إنج رغم التعب بعدج تحاولين وتكملين وتبقين محافظة على أشياء هواية من نفسج. بس أريدج تعرفين إن مو مطلوب منج تكونين صلبة طول الوقت ولا مطلوب منج تتجاوزين كلشي بسرعة. حتى بالأيام اللي ما عندج بيها طاقة تسوين شي تبقين إنتِ ريام اللي أعتز بيها.`

### Page 3 — Because You’re Reyam

Header: number `٠٣`, English `Because You're Reyam`, title `لأنج ريام`, intro `هذا الجزء يمكن أكثر جزء يشرح فكرة الهدية كلها وليش حبيت أسويها إلج بالضبط`.

Create an emerald-centered manifesto:

- Oversized Amiri quote mark.
- `مو لازم تسوين شي حتى يكون إلج مكان،`
- `أني أعتز بيج لأنج ريام وبس.`
- Exact two intro lines from content:
  - `أكو أشخاص وجودهم بحياتنا يصير جزء من الأيام والتفاصيل من غير ما يحتاجون يسوون شي استثنائي حتى نحس بقيمتهم.`
  - `وإنتِ من هالأشخاص. مو محتاج أرتب قائمة أسباب حتى أبرر ليش أعتز بصداقتنا، لأن الموضوع ببساطة إنج إنتِ ريام وهذا وحده يعنيلي هواية.`

Four numbered blocks:

1. `لأنج إنتِ وبس`: exact text in `src/content.ts` is part of the required copy; use one block paragraph about friendship having no conditions.
2. `وجودج يخليني أبتسم`: exact text in content inventory.
3. `بكل حالاتج مو بس الأيام الحلوة`: exact text.
4. `قيمتج مو بشكد تسوين للناس`: exact text.

Closing quote:

`مو كل شي حلو لازم تكون إله مناسبة حتى نحچي عنه،` + `وأني حبيت أخلي هالشي موجود إلج حتى ترجعين تقرينه متى ما ودج.`
Attribution: `— من صديقج اللي يعتز بوجودج`

### Page 4 — Letters for You

Header: number `٠٤`, English `Letters for You`, title `رسايل إلج`, intro `هنا خمس رسايل كتبتلج بيهن شوية حچي جان ببالي من زمان وكل وحدة بيها شي مختلف عن الثانية اختاري الظرف اللي يعجبج وافتحيه واقري براحتج`.

Create five animated envelopes.

Exact letter titles/stamps/signatures:

1. `شكراً لأنج ريام` / `شكراً` / `صديقج رودري`
2. `أكثر شي أقدّره بيج` / `تقدير` / `صديق يقدّر شخصيتج`
3. `أحب طريقة تفكيرج` / `أفكارج` / `اللي يحب يسمع أفكارج`
4. `حلو من الواحد يكون مفهوم` / `راحة` / `صديقج اللي يرتاح بسوالفج`
5. `أشياء يمكن ما أگولها كفاية` / `من القلب` / `صديقج اللي يتمنى لج الخير`

Use every paragraph in `src/content.ts` for these letters. The visible result must keep the exact salutation, line breaks, and sign-off.

Envelope behavior: after click, set a 620 ms peeking state (flap rotates open, letter rises), then open a modal. Modal max height 86dvh, paper card, border top accent, close button top-left, body scroll lock, Escape and backdrop close.

### Page 5 — Open When

Header: number `٠٥`, English `Open When...`, title `افتحيها من تحتاجينها`, intro `خليت إلج هنا مجموعة رسايل وكل وحدة إلها وقتها مو شرط تقرينهن كلهن هسه ولا أكو ترتيب معين اختاري الرسالة اللي تحسينها أقرب إلج بهاللحظة`.

Create six cards exactly from these triggers:

1. `من تشكّين بنفسج`
2. `من تحققين شي كنتِ تتمنيه`
3. `من تحتاجين تسمعين حچي حلو`
4. `من يكون يومج ثگيل`
5. `من تنسين شنو يميزج`
6. `من تريدين تقرين شي حلو وبس`

Exact cards:

- 1 title `لا تنسين نفسج`, sign `رودري، صديقج`
- 2 title `ألف مبروك يا دكتورتنا`, sign `أول المهنئين من بعيد أو قريب`
- 3 title `هاي إلج وبلا مناسبة`, sign `صديقج رودري`
- 4 title `مو لازم كلشي اليوم`, sign `اللي يتمنى لج الراحة`
- 5 title `هاي ريام اللي أعرفها`, sign `صديقج اللي يعرفج ويعتز بيج`
- 6 title `رسالة من غير سبب`, sign `من رودري`

Card colors use emerald-deep, gold, crimson, forest, emerald-ink and gold-deep. Icons: moon, star, heart, cloud, snowflake, sparkle. Subtexts:

`لمن يكثر التفكير`, `للأخبار الحلوة`, `لمن تحتاجين كلمة حلوة`, `للأيام الثقيلة`, `لمن تنسين شكد إنتي مميزة`, `من غير مناسبة`.

Track revealed state locally and show `سبق وفتحتيها` after opening; otherwise `افتحي الظرف`.

### Page 6 — Ahead

Header: number `٠٦`, English `All The Things Ahead`, title `كل اللي جاي بـ مستقبلج`, intro `هاي القسم مو عن الدراسة ولا الشغل، هاي القسم عن حياتج. عن كل شي أني أتمناه لج، ومن قلبي، وأدعيلج بية.`

Create a centered vertical golden timeline with six wishes:

1. `توصلين لكل شي ببالج`
2. `تصيرين صيدلانية تفتخرين بنفسج`
3. `تلقين راحة تشبهج`
4. `تبقين تضحكين من قلبج`
5. `تعيشين حياة تختارينها إنتِ`
6. `وتبقى صداقتنا من الأشياء الحلوة`

Use exact text from `src/content.ts`. Desktop alternates left/right in two columns; mobile right-aligns content against a thread at 27 px.

Closing:

`عساج توصلين، عساج تبجين،` / `عساج تبقين تضحگين من قلبج.`
`وأن أتمنى نبقى أصدقاء لـ طول العمر`

### Page 7 — Keepsakes

Header: number `٠٧`, English `Little Keepsakes`, title `تذكارات صغيرونة`, ivory variant.

Create five exportable cards with exact content:

1. `بطاقة إلك` — `لريام اللي وجودها وحده سبب كافي حتى نسويلها شي حلو.` — `تستاهلين كل خير يا ريومة` — gold.
2. `لا تنسين شنو يميزج` — `عقلج وشخصيتج وصراحتج وطيبتج وضحكتج. هاي تفاصيلج اللي تخليج إنتِ، وما تحتاجين تبدلينها حتى تشبهين أحد.` — `خليج قريبة من نفسج` — emerald.
3. `هدية عيد ميلاد ٢٠٢٧` — `شي صغير من صديق يعتز بيج ويتمنى تكون سنتج الجديدة مليانة أشياء تفرحج.` — `كل عام وإنتِ بخير يا ريومة` — crimson.
4. `أمنية إلج` — `توصلين للأشياء اللي تتمنينها وتلقين راحة بالطريق وتبقين تضحكين من قلبج.` — `كل الخير إلج` — gold.
5. `بس حبيت أگولج` — `أعتز بصداقتنا وأحب وجودج بحياتي من غير شروط ولا حسابات ولا مناسبة معينة.` — `من صديقج رودري` — emerald.

Each card contains label `تذكارة ليا ريومة`, right/bottom ornaments, gold frame, title, body, sign-off and footer `BECAUSE YOU'RE REYAM · CHRISTMAS & NEW YEAR 2027`.

Export card only, not the download controls, at 3x resolution. PNG filename `reyam-keepsake-{id}.png`; PDF filename `reyam-keepsake-{id}.pdf`. PDF format A5, 105 mm image width, centered and proportional height.

### Page 8 — Main Letter

Header: number `٠٨`, English `The Main Letter`, title `الرسالة الرئيسية`.

Create a continuous paper manuscript containing `ريومة،` and exactly these eight paragraphs:

1. ما أعرف إذا أكو طريقة مثالية أشرح بيها ليش سويت كل هالشي بس أعتقد ما أحتاج أدوّر على سبب معقد. سويته لأنج صديقتي ولأنج إنسانة أعتز بيها ولأن مرات أحب أعبّر عن قيمة شخص بحياتي بطريقة تبقى عنده مو بس كلمة تنقال وتنتهي. ماكو مناسبة كبيرة لازم تسبق هالشي ولا أريد منج أي رد معين. حبيت أسويلج مساحة صغيرة كلها تفاصيل تذكّرج بشكد وجودج عزيز.
2. ريومة، من أول ما عرفتك أكو أشياء بشخصيتج شدتني. صراحتج وطريقتج بالحچي ووضوحج وحتى إصرارج على رأيج من تكونين مقتنعة بيه. أحب إنج ما تحاولين ترضين الكل على حساب نفسج وأحب إن عندج شخصية مو سهلة تنحط بقالب. وأكيد مو معناها إنج لازم تكونين مثالية أو ما تغلطين، محد هيچ. بس أكو فرق بين إن الإنسان يكون عنده عيوبه وبين إن يفقد الأشياء اللي تميزه حتى يعجب الناس، وإنتِ عندج تفاصيل أتمنى تبقين محافظة عليها.
3. وأكثر من مرة لفتني أسلوب تفكيرج. أحب أسمع شلون تشوفين موضوع معين وشنو التفاصيل اللي تنتبهين إلها وشنو الأسئلة اللي تجي ببالج. مرات نتفق ومرات تختلف وجهات نظرنا وهذا شي طبيعي، بس يبقى الحچي وياج ممتع لأن أعرف إن ورا كلامج طريقة تفكير خاصة بيج. وما أريدج تحسين إن لازم كل الناس يفهمونج من أول مرة أو إن عليج تبسطين أفكارج حتى تصير مقبولة عندهم. خلي عندج فضولج وخليج تسألين وتفكرين وتوصلين لقناعاتج بنفسج.
4. وأريدج تعرفين شغلة ثانية. مرات مجرد أشوف اسمج أو تجيني رسالة منج أو أتذكر سالفة صارت بيناتنا أبتسم. مو لأن أكو شي كبير صار ولا لأن لازم تكون عندي حجة حتى أفرح. بس لأنج صرتي من الأشخاص اللي وجودهم مرتبط عندي بأشياء حلوة. سوالفنا وضحكتج وتعليقاتج وحتى اختلافاتنا الصغيرة كلها صارت تفاصيل أعتز بيها. يمكن ما أگول هالحچي بكل مرة بس هذا ما يعني إن قيمته قليلة عندي.
5. أحب أشكرج على صداقتج وعلى كل مرة شاركتيني بيها سالفة أو فكرة أو حتى شي عادي من يومج. وأحب أشكرج على صراحتج وعلى طيبتج وعلى ضحكتج وعلى كونج على طبيعتج وياي. وما أريدج تفهمين هالكلام كأنه لازم تظلين متاحة أو لازم تحچين كل يوم أو لازم تكونين بخير حتى تبقى صداقتنا حلوة. عندج حياتج وأيامج ومساحتج وأنا أحترم هذا كله. وجودج عزيز حتى من تكونين مشغولة وحتى من ما يكون عندج حيل للحچي.
6. وبالنسبة لكل اللي جاي أتمنى أشوفج تحققين الأشياء اللي تتمنينها وحدة ورا الثانية. أتمنى تصيرين صيدلانية تفتخرين بنفسج وبعلمج وشغلج وأتمنى تشوفين نتيجة تعبج. بس مو هذا كل اللي أتمناه إلج. أتمنى هم تعيشين وتضحكين وتجربين وتسافرين وتلقين أشياء تحبينها بعيد عن الدراسة والمسؤوليات. أتمنى تكون حياتج بيها تفاصيل إنتِ اخترتيها لأنج تحبينها مو لأن أحد ينتظرها منج. وأتمنى تعرفين إن قيمتج مو متوقفة على درجة ولا إنجاز ولا مرحلة دراسية.
7. وأكو أمنية إلي همين وهي إن صداقتنا تستمر. أتمنى بعد سنين نرجع نحچي عن هالأيام ونضحك على سوالفنا ونتذكر شكد كانت عدنا تفاصيل صغيرة صارت ذكريات. أتمنى أظل أسمع أخبارج وأفرح لنجاحاتج وأشوفج تكبرين وتوصلين للأشياء اللي ببالج. مو مطلوب من الحياة تبقى مثل ما هي حتى تبقى الناس عزيزة، وأتمنى مهما تغيرت مراحلنا تبقى بيناتنا هالمودة والاحترام.
8. كل عام وإنتِ بخير يا ريومة. أتمنى سنتج الجديدة تكون أحن عليج وأحلى من اللي تتوقعينه، وأتمنى تلقين بيها أسباب هواية تفرحين. وشكراً لأنج ريام، بكل التفاصيل اللي تخليج إنتِ. أعتز بصداقتنا أكثر مما أگدر أختصره برسالة، ولهذا سويت لج هالعالم الصغير.

Sign exactly: `صديقج رودري، دائماً`

Under the manuscript include optional reply:

Title: `إذا ودج تكتبين شي` or visible implementation currently `وإذا ودج تكتبين شي`.

Text: `خليت إلج هالمكان إذا بعد ما تقرين الرسالة صار ببالج شي تحبين تكتبينه أي شي يخطر ببالج اكتبيه حتى لو مجرد كلمة ومو لازم تكتبين شي أصلاً خلي المكان مثل ما هو إذا ما ودج`

Textarea placeholder: `شنو ببالج يا ريومة؟`

Send button: `خليها هنا`

Footnote: `اللي تكتبينه ما ينرسل لأي مكان`

After nonempty submission show: `خليتي كلامج هنا يا ريومة` and the quoted text. No backend or sharing.

## 5. Visual design system

Default variables:

```css
--emerald: #0b3d2e;
--emerald-ink: #0e4a38;
--forest: #123b2d;
--ivory: #f4ede0;
--ivory-warm: #efe6d4;
--ivory-deep: #e6dac4;
--gold: #c9a227;
--gold-soft: #d9bc63;
--gold-deep: #9a7a1c;
--crimson: #a63b2e;
--ink: #2a2118;
--ink-soft: #5a4c3c;
```

Christmas variables:

```css
--emerald: #123d2b;
--emerald-ink: #1d563a;
--forest: #0f3021;
--ivory: #fff6e8;
--ivory-warm: #f5f3ea;
--ivory-deep: #e9e2cf;
--gold: #c7a45b;
--gold-soft: #e5cd91;
--gold-deep: #9c7c3a;
--crimson: #b52935;
--ink: #241d14;
--ink-soft: #5c5142;
```

Create paper cards with:

- radial highlight white 75% at 15% 0,
- 160-degree gradient `ivory -> ivory-warm -> ivory-deep`,
- 1 px gold/35 border,
- exact shadow variables.

Add 5 px multiply radial paper-grain dots with `rgba(154,122,28,.09)`.

## 6. Exact typography

- Display: `Amiri`, weights 400/700/italic 400.
- Body: `Tajawal`, weights 300/400/500/700/800.
- Latin: `Fraunces`, 300/500/600/400 italic.
- Lede line-height 1.95, body 2.05, quote 1.75.
- Section heading clamp `clamp(2.6rem,7vw,4.8rem)`.
- Person header title clamp `clamp(2.6rem,7vw,4.8rem)`.
- Dedication title clamp `clamp(3.2rem,11vw,7.5rem)`.
- Latin labels use 0.32em letter spacing and uppercase.

## 7. Layout measurements

- Main section headers: px20/40, pt96/128, pb64/96.
- Content max widths: 3xl (letter), 4xl (timeline), 5xl (letters/hero), 6xl (person/keepsakes).
- Fixed back button top/right 16 px.
- Drawer tab bottom/left 20 px, 48×48.
- Christmas toggle bottom/right 20 px.
- Music player bottom 80 px/right 20 px.
- Drawer max width 384 px.
- Modal max height 86dvh.
- Border radius cards 12-16 px and controls/pills 999 px.

## 8. Component specifications

### Christmas toggle

Create a fixed pill with a 16×16 tree SVG and text. Normal text `وضع الكريسماس`; Christmas text `إيقاف الكريسماس`. The icon has a 700 ms 18-degree rotation animation. `aria-pressed` equals Christmas state. `aria-busy` equals entering/exiting.

### Music player

Create a persistent hidden `<audio>` element. Tracks:

1. `ليلة صامتة — بيانو`
2. `شجرة الكريسماس — أوركسترالية`
3. `أجراس الكريسماس`

Default volume 0.5. On activation, play if player expanded. On deactivation pause/reset/collapse. Collapsed strip is always visible in Christmas mode. Controls: play/pause, previous, next, mute, range volume. Track end advances. Failure shows `الملف الصوتي غير متوفر`.

### Navigation drawer

Fixed left tab, backdrop, right-side mobile-full/desktop-384 card drawer. Drawer items:

1. `البداية`
2. every 02-08 section

Highlight active route. Close on backdrop, close button or scroll.

### Modal

Desktop and mobile backdrop with 70% forest tint and backdrop blur. Paper card scroll container. Lock body while open, preserve previous overflow, close on Escape.

## 9. Assets and asset reuse

Use no stock or generic graphics where original assets exist.

- Reuse the exact MP3 files.
- Reuse the exact GLB if enabling it; it is a glTF 2.0 model with 10,777 vertices, 42,744 indices, 14,248 triangles, 3.485×3.485×7.790 dimensions and PBR textures.
- Do not use the GLB in the active hero unless it is intentionally replacing the known procedural implementation.
- There are no separate PNG/JPG/SVG assets. Use inline SVG for favicon and UI.
- Use Lucide-style icons for UI, or the existing lucide-react package.

## 10. Technical implementation architecture

Build with React/TypeScript. Use GSAP for curtain and season progress. Use CSS/Tailwind or equivalent utilities. Use React Three Fiber or Three.js for the live hero.

Use local content arrays only; no Supabase/API/database. There is no account or backend.

Keep code split for the Three.js hero if available.

## 11. Christmas tree geometry reconstruction

This is the key visual. Rebuild procedurally:

- Height 2.69 world units.
- Trunk cylinder y 0.20, height 0.46, top/bottom radii 0.095/0.13.
- Foliage origin y 0.34, foliage tip y 2.36, star stem/top y about 2.765.
- Profile formula:

```js
function envelope(t) {
  return Math.pow(Math.max(0, 1 - t), 0.64) * 0.9 + 0.075;
}
function radiusAt(t) {
  return 0.95 * envelope(clamp(t, 0, 1));
}
```

- 18 branch levels from t=0 to t=1.
- Branch count `Math.max(5, Math.round(14 - t*9))`.
- Alternating level phase and deterministic radial seed.
- Branch angle with ±0.12 angle jitter.
- Branch length = radius × (0.70 to 0.98) × alternating 1.06/0.92.
- Each branch has start `(0,y,random±0.025)`, mid at 48% plus down bend, end at full length plus down bend.
- Split each branch into two 7-sided cylinders with tapered radii.
- Add two 7-sided twig cylinders per branch.
- Add smooth detail-2 icosahedron foliage clusters along every branch.
- Cluster colors: `#0c3224`, `#124a32`, `#1d6845`, `#32825a`.
- Foliage roughness 0.76; branch roughness 0.88.
- Add sparse snow ellipsoids `#dce9df` above level 5.
- Add 26 hanging ornaments selected deterministically from 16 kinds.
- Add 22 light dots on anchors.

Do not use a generic cone or stacked triangles. The silhouette must taper through the nonlinear profile and be volumetric/radial, not flat.

## 12. 3D rendering and shader requirements

- Transparent R3F Canvas.
- DPR 1-1.6.
- Camera position `[0,1.2,5.8]`, FOV 42, target `[0,0.38,0]`.
- Scale tree group 1, height 2.69.
- Wrap tree in a y=-0.98 scene group.
- Ambient light 0.62 to 0.55 by season progress, ivory warm.
- Key directional at `[2.6,4.2,2.6]`, intensity 1.18 to 1.30 by progress, `#ffe3b8`, shadows 1024².
- Fill points at `[-2.4,1.7,1.9]` and `[2.1,0.9,2.2]`, with progress-dependent warm gold intensity.
- Contact shadows y 0.004, opacity 0.32, scale 4.6, blur 2.2, far 1.5.
- Do not load a remote HDR environment. Use SRGB output and ACES tone mapping with exposure 1.05.

Garland:

- Catmull-Rom 120 samples.
- 3.25 turns.
- Radius profile ×1.035.
- Crimson `#b52935`.
- Tube radius 0.018.
- Roughness 0.42, metalness 0.18.

Star:

- Five-sided cylinder.
- Gold/ivory materials.
- `metalness 0.75-0.8`, roughness 0.2-0.25.
- Emissive gold and top point light intensity 0.55, distance 1.8.

## 13. Lighting, camera, particles and effects

The tree continuously rotates around Y at elapsed-time ×0.12 radians/s. It does not use OrbitControls.

Ornaments sway:

- z: `sin(time*0.9+phase)*0.05`.
- x: `cos(time*0.7+phase)*0.035`.

Light dots use emissive intensity `0.5 + sin(time*1.35+phase)*0.28`.

The topper star rotates 0.38 radians/s.

Use 95 Three.js point particles around X ±2.3, Y 0-3.2, Z ±1.0-?; update downward and reset. Point size 0.024; ivory; opacity `0.38 + intensity*0.30`, no depthWrite.

Also include 30 CSS snowflakes with 2-5.2 px sizes, 7-14 s duration, negative delays and 0.35-0.65*progress opacity.

## 14. Christmas mode state machine

States:

- `off`: progress 0.
- `entering`: progress interpolating toward 1.
- `on`: progress 1.
- `exiting`: progress interpolating toward 0.

Toggle tracks an intended destination (`0` or `1`) rather than choosing only from numeric progress. The first toggle enters, and rapid repeated toggles reverse the existing destination. Set theme immediately for the destination. A single paused 1.7 s GSAP timeline plays forward from the current playhead to enter and reverses from the current playhead to exit. Do not kill and recreate competing progress tweens.

This is interruptible and reversible.

## 15. Seasonal transitions and animation timeline

At every progress update:

- Set `--season-progress`.
- Set React `seasonProgress`.
- Interpolate hero gradient.
- Interpolate snow-hill colors.
- Scale 2D snow/flakes and 2D stars.
- Update warm glow alpha.
- Reveal hanging ornaments and swing strings.
- Reveal 3D seasonal tree group.
- Change toggle, card, letter and UI palettes through CSS variables.
- Show/expand music UI.

Seasonal 3D group uses y offset `(1-progress)*0.18` and scale `0.97+progress*0.03`. Its meshes use transparent true, opacity=progress and depthWrite only above 0.5.

The DOM theme attribute changes immediately at toggle start, not only after completion:

- entering: `christmas`
- exiting: `default`

Base html/body/background/text transitions use 600 ms ease. Paper and toggle transitions use 400-600 ms.

## 16. All other interactions

- Scroll reveals elements at 12% intersection: 900 ms, y26->0, easing `.16,1,.3,1`.
- Initial section elements animate 34 px to zero, 1 s, stagger 90 ms.
- Entire route main enters 520 ms.
- Envelope flap 650 ms and letter peeking 500-600 ms.
- Letter modal waits 620 ms before opening.
- Section headers expose index return, and fixed return buttons navigate to dedication.
- Keepsake cards export locally.
- Open-When cards track each item's revealed state.
- Reply stays local.

## 17. Responsive behavior

Desktop 1440×900 reference:

- Header hero title 11vw capped 7.5rem.
- Scene fixed top 14vh / height 64vh.
- 4-column index.
- Full desktop section headers and masonry layouts.

Large desktop 1920×1080: preserve max-width and center compositions.

Tablet 768×1024:

- `sm` columns become active.
- Header padding 40 px horizontal/128 px top.
- Person 2-column content, 2-column supporting cards.
- Letters 2 columns.
- Open-When 2 columns with third card spanning 2 rows.

Mobile 390×844:

- 2-column hero index and 1-column detail sections.
- 20 px horizontal page gutters.
- 48 px mobile header top padding.
- Drawer becomes full width.
- Timeline thread at right 27 px.
- Back button hides its text.
- Keep fixed controls reachable and avoid WebGL overlap.

## 18. Performance requirements

- Lazy-load Three.js scene.
- Limit WebGL DPR to 1.6.
- Use InstancedMesh for all procedural branches, twigs and foliage.
- Use deterministic geometry; no random each frame.
- Stop or reduce animation loops under reduced motion.
- Cache/remove GSAP tweens on unmount.
- Use local MP3/audio; do not add remote streaming.
- The external HDR and fonts must not prevent the DOM app from rendering.

## 19. Accessibility requirements

- RTL document.
- Visible focus: 2 px gold outline +3 px offset.
- Route main `aria-live=polite`.
- Dialog roles and `aria-modal`.
- Toggle `aria-pressed` and `aria-busy`.
- Escape closes modal.
- Backdrop and close controls.
- Meaningful fixed control labels.
- No motion for `prefers-reduced-motion`.
- Textarea and volume controls have accessible labels.

## 20. Error handling

- Audio first play may fail; retry once after 600 ms.
- If both attempts fail, show `الملف الصوتي غير متوفر`.
- Audio errors stop playing and idle status.
- External font failure falls back without layout failure.
- External HDR failure must not remove the site or throw a fatal React tree error.
- Missing route uses dedication.
- Keepsake export only changes busy state and safely returns if the DOM target is missing.
- Reply is intentionally impossible to send remotely.

## 21. Testing procedures

1. Build and typecheck.
2. Verify route hashes and browser back/forward.
3. Verify route curtain at 1440×900.
4. Verify toggle off->entering->on->exiting->off.
5. Rapidly reverse a toggle and verify it interpolates from current progress.
6. Verify DOM theme and `--season-progress`.
7. Verify all five letter modals and all six open-when modals.
8. Verify Escape/backdrop close and body overflow restoration.
9. Play/stop/next/previous/mute/volume for each MP3.
10. Export all five PNG/PDF cards.
11. Verify responsive breakpoints at 1920×1080, 1440×900, 768×1024 and 390×844.
12. Verify reduced motion.
13. Verify no network call for reply submission.

## 22. Visual comparison requirements

Compare at least:

- Dedication at normal and Christmas modes.
- Tree silhouette and ornament distribution.
- Snow hill and hanging ornament layers.
- Header-to-content spacing.
- Person masonry/card widths.
- Envelope open state and modal.
- Drawer open state.
- Main letter manuscript.
- Keepsake card export content.
- Mobile cards and timeline alignment.

Do not compare against a stock Christmas landing page or generic cone.

## 23. Acceptance criteria

- The app is Arabic RTL and every exact page text is included.
- The first page is a deep green personal gift hero, not a generic app screen.
- The central tree is a procedural 18-level radial volume with garland, 26 ornaments, 22 lights and five-point topper.
- Christmas mode is reversible and 1.7 seconds.
- Navigation is hash-based with emerald curtain.
- All letter, open-when and keepsake interactions work.
- Music activates/deactivates with the mode.
- PNG/PDF exports are local.
- Reply never leaves the device.
- Responsive layouts match desktop/tablet/mobile.
- Reduced motion is respected.
- External HDR/fonts are optional fallbacks.

## 24. Known limitations and unverified details

- Source is the authority for all values above.
- The active live 3D implementation is procedural. The bundled GLB is not loaded by active code.
- Exact MP3 durations and live rendered tree appearance could not be verified in the available runtime because external fonts and Drei HDR DNS requests failed.
- The GLB extra metadata says 2048 px PBR textures, but exact texture dimensions should be independently verified before use.
- `.bolt/memory.md` appears to describe an older or alternate full-3D desk concept. It must not override active source code.
- The live source has one lint Fast Refresh warning in `christmas.tsx`; it has no lint errors.
- Production build and strict TypeScript check pass.

## 25. Exact standalone content appendix

### Because You're Reyam — four exact blocks

**لأنج إنتِ وبس**

مو كل صداقة لازم يكون وراها مصلحة أو موقف كبير حتى تصير مهمة. مرات نرتاح لشخص لأن وجوده بحد ذاته حلو ولأن سوالفه قريبة من القلب ولأن شخصيته تخلينا نحب نعرف عنه أكثر. وأني أعتز بيج لأنج ريام مو لأنج مطالبة تسوين شي إلي. ما أريد من صداقتنا إنج تثبتين قيمتج إلي كل يوم، مكانتج مو مرتبطة بشكد تقدمين أو شكد تكونين موجودة.

**وجودج يخليني أبتسم**

هاي من الأشياء اللي يمكن ما أعرف أوصلها مثل ما أحس بيها. مرات أشوف رسالة منج أو أتذكر سالفة صارت بيناتنا وأبتسم وحدي. مو لازم تكون أكو مناسبة ولا لازم يصير شي مهم. مجرد إنج موجودة وإن بيناتنا هالسوالف والتفاصيل يخليني أفرح. وأحب إن بعض الأشخاص يگدرون يخلون اليوم ألطف من غير ما يقصدون، وإنتِ وحدة منهم.

**بكل حالاتج مو بس الأيام الحلوة**

أحب سوالفج من تكونين رايقة وأحب أسمعج من تكونين متحمسة لشي وأحب وجودج حتى بالأيام اللي ما عندج بيها حيل للحچي. مو لازم تكونين بأحسن حالاتج حتى تبقين صديقتي ولا لازم تضحكين حتى أحس إن كلشي تمام. ما أريدج تحسين إن عليج تمثلين إنج بخير وياي. خليج على طبيعتج وبالمقدار اللي يريحج، هذا أكثر شي أريده من صداقتنا.

**قيمتج مو بشكد تسوين للناس**

أتمنى ما تقيسين نفسج دائماً على أساس شنو أنجزتي أو شكد فدتي غيرج أو شكد قدرتي تتحملين. إنتِ مو درجاتج ولا إنتاجيتج ولا رأي شخص بيج. ومن حقج تكون عندج أيام عادية وأيام تتعبين بيها وأيام ما تسوين بيها أي شي. هذا كله ما ينقص منج ولا يغيّر نظرتي إلج. صداقتي وياج مو حساب حتى كل يوم لازم تضيفين بيه شي حتى تبقين مهمة.

### Letters for You — exact bodies

**شكراً لأنج ريام**

ريومة،

يمكن ما أكرر هالحچي كفاية بس أني فعلاً ممتن إنج صرتي جزء من أيامي. مو بس بسبب موقف معين ولا لأنج سويتي شي لازم أرد عليه بالشكر. ممتن لشخصيتج ولسوالفج ولطريقة تفكيرج وحتى للتفاصيل الصغيرة اللي تصير بيناتنا ويمكن ما ننتبه إلها بوقتها.

أحب إن الحچي وياج مو نسخة من حچي أي شخص ثاني وأحب إن عندج رأيج وطريقتج وإنج تكدرين تختلفين وتحچين بصراحة. وأحب إن صداقتنا بيها تفاصيل خاصة بيها ما تحتاج شرح لأحد.

فشكراً لأنج إنتِ وشكراً على كل مرة خليتي بيها يومي أحسن من غير ما تدرين.

Sign: صديقج رودري

**أكثر شي أقدّره بيج**

ريومتي،

أكثر شي أقدّره بيج إنج ما تتخلين عن نفسج بسهولة. عندج أفكارج وقناعاتج وطريقتج الخاصة وما أشوفج تركضين ورا قبول الناس على حساب كل هذا. تعرفين شنو يعجبج وشنو ما يناسبج وتگدرين توصلين هالشي بوضوح.

مو معناها لازم تبقين نفس الشخص بكل تفصيلة أو ما تتغيرين أبداً. كلنا نتغير ونتعلم، بس أكو فرق بين إن الواحد يتطور وبين إن يضيع نفسه حتى يصير على مزاج غيره. وأني أتمنى تبقين دائماً قريبة من نفسج ومن الأشياء اللي تمثلج.

هاي صفة أحترمها بيج أكثر مما تتصورين.

Sign: صديق يقدّر شخصيتج

**أحب طريقة تفكيرج**

ريومة،

من الأشياء اللي أحبها بسوالفنا طريقة تفكيرج. أحب من تفتحين موضوع وتبدين تربطين التفاصيل ببعض وأحب الأسئلة اللي تجي ببالج وأحب من أشوف الموضوع من زاوية ثانية لأنج خليتيني أنتبه إلها.

مو كل مرة لازم نتفق ومو كل مرة لازم نوصل لنفس النتيجة، بالعكس مرات الاختلاف نفسه يخلي الحچي أحلى. المهم عندي إن أسمع شنو تفكرين بيه وأعرف شلون شفتي الموضوع. وأتمنى ما تحسين يوماً إن أفكارج لازم تكون أسهل أو أقرب للناس حتى تستحق تنسمع.

خلي عقلج يظل فضولي وخليج تسألين وتشكّين وتدورين على جوابج بنفسج.

Sign: اللي يحب يسمع أفكارج

**حلو من الواحد يكون مفهوم**

ريومتي،

أكو فرق بين تحچي ويا شخص وبين تحس إن الشخص فعلاً دا يسمعك. وياج مرات أگدر أحچي بعفوية ومن دون ما أظل أرتب كل كلمة وأشرح شنو أقصد من كل تفصيلة. وأحب من يصير بيناتنا حچي نفهم بيه بعض حتى لو الموضوع بسيط.

ما أعتبر هالشي أمر عادي أو مضمون. وجود شخص ترتاح بالحچي وياه وتگدر تكون على طبيعتك من غير ما تحس إنك لازم تثبت شي هو بحد ذاته شي أقدّره.

شكراً لأن سوالفج وصداقتج بيها هالراحة.

Sign: صديقج اللي يرتاح بسوالفج

**أشياء يمكن ما أگولها كفاية**

ريومة،

أكو شغلات نحس بيها ونعتبرها واضحة لدرجة ننسى نحچي عنها. بس مو كلشي واضح لازم يظل ساكت، ولهذا أريد أگولج إن وجودج عزيز عليّ وإن صداقتنا من الأشياء اللي أفرح بيها وأحافظ عليها.

أفرح من أسمع عن نجاحج وأتمنى أشوفج توصلين للأشياء اللي تتمنينها وأتضايق من أعرف إن يومج كان ثقيل. مو لأن لازم أكون حاضر بكل تفصيلة ولا لأن مطلوب منج تحچين بكلشي، بس لأنج صديقتي ويهمني أمرج.

وأتمنى من كل قلبي تبقين تعرفين إن أكو شخص يفرح لفرحتج ويدعيلج بالخير حتى بالأيام العادية اللي ما بيها أي مناسبة.

أعتز بيج يا ريومة، وهذا الحچي مو مرتبط بيوم ولا بتاريخ.

Sign: صديقج اللي يتمنى لج الخير

### Open When — exact bodies

**من تشكّين بنفسج**

ريومة،

أعرف إن مرات الواحد يشوف عيوبه وتقصيره أو يتذكر موقف ما كان راضي عنه وينسى كل الأشياء الثانية اللي بيه. بس لا تخلين لحظة شك تختصرج كلها. إنتِ أكثر من غلطة وأكثر من يوم مو موفق وأكثر من رأي ممكن تسمعينه من شخص.

تذكري شكد بيج أشياء حلوة وشكد عندج عقل وشخصية وأشياء تميزج. ومو لازم هسه تقتنعين بكل كلمة، بس لا تحكمين على نفسج وإنتِ متعبة ولا تخلين شعور مؤقت يصير حكم نهائي عليج.

Sign: رودري، صديقج

**من تحققين شي كنتِ تتمنيه**

ريومتي،

تدرين شكد أفرح من أسمع إنج وصلتي لشي تعبتي عليه؟ أتمنى هسه تعطين نفسج حقها وتفرحين باللي سويتيه من غير ما تنتقلين مباشرة للشي اللي بعده أو تقللين من إنجازج لأن غيرج حقق أكثر.

هذا إنجازج وإلج حق تفتخرين بيه. أتمنى يكون واحد من أشياء هواية حلوة تنتظرج، وأتمنى أشوفج تحققين اللي ببالج خطوة ورا خطوة.

فخور بيج من هسه يا دكتورتنا، وألف مبروك من كل قلبي.

Sign: أول المهنئين من بعيد أو قريب

**من تحتاجين تسمعين حچي حلو**

ريومة،

بس حبيت أذكّرج إنج صديقة عزيزة وإن وجودج بحياتي شي أعتز بيه. أحب سوالفج وأحب ضحكتج وأحب شخصيتج حتى بالأشياء اللي يمكن إنتِ تشوفينها عادية وما تستاهل تنذكر.

ماكو شي مطلوب منج بعد ما تقرين هالرسالة لا رد ولا كلام مقابل. اعتبريها تذكير صغير من صديق يحب يشوفج بخير ويفرح من يعرف إنج مرتاحة.

وأتمنى يومج يصير ألطف ولو بشي بسيط.

Sign: صديقج رودري

**من يكون يومج ثگيل**

ريومة،

إذا يومج مو زين وإذا كلشي متراكم براسج فمو لازم هسه تحلين كلشي ولا لازم تطلعين من هاليوم بإنجاز جديد. بعض الأيام أقصى شي نكدر نسويه هو نعدّيها ونرتاح شوية وهذا مو فشل ولا تقصير.

خذي وقتج وسوي الشي اللي يخفف عليج حتى لو كان بسيط. وإذا ما عندج حيل للحچي هم عادي. لا تضغطين على نفسج حتى تبينين للناس إنج بخير.

أتمنى الليلة تكون أهدأ عليج من اليوم وأتمنى باچر يكون أخف.

Sign: اللي يتمنى لج الراحة

**من تنسين شنو يميزج**

ريومة،

إنتِ البنية اللي عندها طريقة تفكيرها الخاصة واللي تحچي بصراحة واللي بيها طيبة واضحة واللي ضحكتها تنعرف. إنتِ سوالفنا والمواضيع اللي نختلف بيها ونرجع نكملها والتفاصيل الصغيرة اللي صارت جزء من صداقتنا.

مو لازم تكونين أفضل نسخة من نفسج كل يوم حتى تستحقين التقدير. ولا لازم تشبهين الصورة اللي راسمتها عن نفسج حتى تكونين كافية.

إنتِ ريام بكل أيامها الحلوة والمتعبة والعادية. لا تنسين هالشي.

Sign: صديقج اللي يعرفج ويعتز بيج

**من تريدين تقرين شي حلو وبس**

ريومة،

ماكو مناسبة ولا أكو موضوع معين أريد أحچي بيه. بس مرات الواحد يتذكر صديقته ويحب يوصللها كلمة حلوة من غير مقدمات.

أني سعيد إن صداقتنا صارت جزء من حياتي وأحب إن عندي إنسانة مثلج أگدر أشارك وياها سوالف وأفكار وتفاصيل من يومي. وأتمنى تبقين دائماً محاطة بناس يعرفون قيمتج ويعاملوج بالطريقة اللي تستحقينها.

هذا كل الموضوع. حبيت أگولج إنج عزيزة وبس.

Sign: من رودري

### Ahead — exact wish bodies

**توصلين لكل شي ببالج**

أتمنى كل هدف محتفظة بيه بينج وبين نفسج يصير إله طريق وتوصلين إله. مو بس الأشياء اللي تحچين عنها للناس، حتى الأمنيات الصغيرة اللي يمكن ما شاركتيها ويا أحد. أتمنى تشوفين نفسج بالمكان اللي تتمنيه وتكونين راضية عن الطريق اللي وصلج إله.

**تصيرين صيدلانية تفتخرين بنفسج**

أتمنى أشوفج دكتورة شاطرة ومتمكنة وتحب شغلها وتعرف قيمة اللي تسويه. مو بس شهادة أو لقب، أتمنى تصيرين إنسانة مرتاحة بالمكان اللي اختارته وتتعاملين ويا الناس بعلمج وضميرج وطريقتج الخاصة. وأعرف إن الطريق مو دائماً سهل بس أتمنى كل تعبج يوصّلج لشي يستاهل.

**تلقين راحة تشبهج**

أتمنى تجيج أيام ما تحتاجين بيها تظلين تفكرين بكلشي ولا تحسبين حساب كل تفصيلة. أيام تنامين بيها وإنتِ مرتاحة وتصحين وماكو ثقل على بالج. راحة حقيقية مو مجرد ساعات فراغ بين مسؤولية ومسؤولية.

**تبقين تضحكين من قلبج**

أتمنى ما تفقدين ضحكتج وأتمنى تبقى بحياتج أسباب هواية تخليج تضحكين من قلبج. مو لأن لازم تكونين سعيدة طول الوقت، بس لأنج تستحقين أيام خفيفة وسوالف حلوة ولحظات ما تحتاجين بيها تفكرين بشي غير إنج مبسوطة.

**تعيشين حياة تختارينها إنتِ**

أتمنى تعيشين حياة تشبهج مو حياة مرسومة على توقعات غيرج. تجربين أشياء جديدة وتسافرين وتشوفين أماكن وتتعرفين على ناس وتغيرين رأيج إذا حبيتي. أتمنى تكون عندج مساحة تختارين بيها شنو تريدين وشنو ما تريدين وتعيشين بالطريقة اللي تحسينها مناسبة إلج.

**وتبقى صداقتنا من الأشياء الحلوة**

ومن بين كل هالأمنيات أتمنى نبقى أصدقاء لسنين طويلة. تتغير أيامنا وتنشغل حياتنا ونمر بمراحل مختلفة بس تبقى بيناتنا هالمودة وهالسوالف. أتمنى أظل أسمع أخبارج الحلوة وأفرح لنجاحاتج وأشوفج توصلين للأماكن اللي تحلمين بيها. وأتمنى تبقين تعرفين إن عندج صديق يتمنى لج الخير بصدق.

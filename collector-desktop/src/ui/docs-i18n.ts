/** 「?」 설명의 영어 · 일본어 · 중국어판 (원문: docs.ts의 DOCS_KO) */
type Docs = Record<string, [string, string]>;
const mk = (tipLabel: string) => ({
  lead: (t: string) => `<p class="dlead">${t}</p>`,
  tip: (t: string) => `<div class="dtip"><b>${tipLabel}</b><p>${t}</p></div>`,
  ex: (t: string) => `<div class="dex">${t}</div>`,
  src: (...t: string[]) => `<div class="dsrc">${t.map((x) => `<span>${x}</span>`).join('')}</div>`,
});

/* ---------------- English ---------------- */
const E = mk('Good to know');
export const DOCS_EN: Docs = {
  ring: ['What is this number?', `
${E.lead('It sets the amount of sound your ears can take in a week at <b>100%</b>, and shows how much you have used so far.')}
<h4>Think of it like a phone data plan</h4>
<p>You get a fixed amount per week, and <b>louder listening uses it up faster.</b> Resting brings some back, and records older than 7 days drop off.</p>
<h4>How long until 100%?</h4>
<table class="dtbl">
  <tr><th>Loudness</th><th>Per week</th></tr>
  <tr><td>75 dB · quiet café</td><td><b>40 h</b></td></tr>
  <tr><td>80 dB · inside a subway</td><td><b>13 h</b></td></tr>
  <tr><td>85 dB · busy street</td><td><b>4 h</b></td></tr>
  <tr><td>90 dB · next to a motorbike</td><td><b>1 h 20 min</b></td></tr>
</table>
<p>Every 3 dB louder <b>halves</b> the time you get. Under 18, the stricter teen limit in this table applies. Adults can switch to the adult limit (80 dB × 40 h) in Settings.</p>
${E.tip('This is not a hearing test. Use it to compare yourself with last week.')}
${E.src('ITU-T H.870 safe listening')}`],

  gauge: ['Caution line and limit', `
${E.lead('You get one alert at <b>80%</b> and one at <b>100%</b>.')}
<h4>Caution (80%)</h4>
<p>Not much of this week's amount is left. Turn the volume down a little or add some breaks.</p>
<h4>Limit (100%)</h4>
<p>You have used this week's amount. If you turn on “Lower the volume if I ignore the limit reached alert for 10 min” in Settings, SafeEar lowers the volume for you.</p>
${E.src('ITU-T H.870 warnings')}`],

  kurtosis: ['What is sound sharpness?', `
${E.lead('At the same loudness, sudden <b>“bang!”</b> sounds are harder on your ears.')}
${E.ex('Gentle piano → <b>Smooth</b><br>Typical song → <b>Normal</b><br>Shooter games, drum solos → <b>Sharp</b>')}
<h4>So that time counts for more</h4>
<p>Sharp sounds hit your ears hard in a short moment, so each second counts as longer. A weight of <b>×2.0</b> means one second counted as two.</p>
${E.tip('This method comes from studies of factory noise. Exactly how much riskier music and games are is not known yet, so it is applied only as a “be a bit more careful” factor.')}
${E.src('Goley et al. 2011', 'Zhang et al. 2022')}`],

  fatigue: ['Why two kinds of fatigue?', `
${E.lead('Ear fatigue comes in a kind that <b>fades quickly</b> and a kind that <b>lingers</b>.')}
<h4>Fades quickly <i class="dot amber"></i></h4>
<p>Take your earphones out for just <b>30 minutes</b> and more than half of it goes away, like muffled ears clearing up after a loud place.</p>
<h4>Fades slowly <i class="dot blue"></i></h4>
<p>This takes over <b>4 hours</b> to fade. It is the tiredness still there in the evening after a long day of listening.</p>
<h4>Reading the graph</h4>
<p>The orange area is total fatigue; the blue area is the slow part of it. When you rest, the orange drops first.</p>
${E.tip('The recovery speeds come from an experiment with one person, so they can differ from person to person.')}
${E.src('Patuzzi 1998')}`],

  recovery: ["Why resting doesn't reach 0%", `
${E.lead('Hearing can come back while nerve connections in the ear <b>may recover less.</b>')}
<p>It is common to hear less after loud sound and then recover. Research suggests some nerve connections in the ear may not recover at that point.</p>
<h4>So it is calculated like this</h4>
<ul class="dlist"><li><b>40%</b> of what you heard fades with rest (over 30 min and 4 h)</li><li>The other <b>60%</b> stays for a week</li><li>After 7 days, that day's records drop off</li></ul>
${E.tip('The 40% / 60% split is a provisional choice by the team and may change as more research comes out.')}
${E.src('Kujawa & Liberman', 'Patuzzi 1998')}`],

  bands: ['How to read the pitch chart', `
${E.lead('It shows <b>which pitches you listened to most</b>, from low to high.')}
<h4>Each bar is one pitch</h4>
<p>Left is low sound like bass; right is high sound like hi-hats. The taller the bar, the more you heard that pitch.</p>
<h4>Watch the red zone (3–6 kHz)</h4>
<p>The cochlea in your ear is laid out like piano keys, each spot handling one pitch. The part handling around <b>4 kHz</b> (consonants like “s” and “ch”, birdsong) is the first to tire from noise.</p>
${E.tip('Bars are relative, with the tallest set to 100. Your earphones\' own EQ and noise cancelling are not included.')}
${E.src('ISO 1999', 'Noise notch at 4 kHz')}`],

  future: ['How is the 10-year sound made?', `
${E.lead('The expected change in hearing if you keep listening like now is turned into a <b>sound filter</b>.')}
<h4>Tap the numbers in the sentence</h4>
<ul class="dlist"><li><b>How many years</b>: 1 to 30</li><li><b>How loud</b>: 10 dB quieter to 10 dB louder than usual</li></ul>
<p>The dotted line is the same period at your usual volume; the solid line is your choice.</p>
<h4>Why can't I pick the pitch?</h4>
<p>The international standard formula is only defined for <b>6 pitches from 500 Hz to 6 kHz</b>. Values in between are joined up.</p>
<h4>If it comes out near 0</h4>
<p>Your listening level is below the point where the formula starts to show change (75 dB at 4 kHz). Turn it up to hear the difference.</p>
${E.tip('The formula is built from statistics on adults, so it cannot predict your own ears exactly. Age-related change is not included.')}
${E.src('ISO 1999:2013')}`],

  tier: ['How is sound measured?', `
${E.lead('SafeEar takes the sound your computer plays, <b>turns it into numbers every second, and throws the sound away.</b>')}
<h4>No recording</h4>
<p>Only numbers like loudness, sharpness and amount per pitch are kept. The sound itself is never saved or sent anywhere.</p>
<h4>Loudness is an estimate</h4>
<p>The same volume can be louder or quieter depending on the earphones, so it may be off by about <b>±10 dB</b>. You can adjust it for your earphones under Output devices in Settings.</p>
<h4>Sound that is not counted</h4>
<ul class="dlist"><li>Sound played through speakers</li><li>Muted sound</li><li>Sound played in “In 10 yrs”</li></ul>
${E.tip('Sometimes the computer reports earphones as speakers. If so, tap “It\'s earphones” on the Today screen.')}`],

  basis: ['How it is calculated', `
${E.lead('Every number on screen comes from international standards and research papers.')}
<table class="dtbl">
  <tr><th>What</th><th>Source</th></tr>
  <tr><td>Weekly amount</td><td>ITU-T H.870</td></tr>
  <tr><td>Ear-weighted loudness (A-weighting)</td><td>IEC 61672 · ISO 226</td></tr>
  <tr><td>Sound sharpness</td><td>Goley 2011 · Zhang 2022</td></tr>
  <tr><td>Recovery speed</td><td>Patuzzi 1998</td></tr>
  <tr><td>10-year change</td><td>ISO 1999:2013</td></tr>
</table>
${E.tip('Most of this research was done with adults. Treat the numbers as <b>a way to compare your own habits</b>, not as an exact amount of damage.')}`],

  notmed: ['Not a medical device', `
${E.lead('SafeEar is a <b>habit helper</b> for your ears. It does not diagnose hearing loss.')}
<h4>What it does not do</h4>
<ul class="dlist"><li>Tell you that you are “safe”</li><li>Measure your actual hearing</li><li>Compare scores with other people</li></ul>
<h4>See a doctor if</h4>
<ul class="dlist"><li>Your ears keep ringing</li><li>A muffled feeling lasts over a day</li><li>You suddenly hear less in one ear (go right away)</li></ul>`],

  nocompare: ['Comparing with friends', `
${E.lead('We left this out <b>on purpose.</b>')}
<p>Surveys suggest about <b>1 in 6</b> Korean middle and high school students already have some hearing loss. Ranking scores could hurt those students instead of helping.</p>
<p>So SafeEar only compares you with <b>yourself last week</b>.</p>
${E.src('Korean Society of Otorhinolaryngology 2017', 'Seoul National University Hospital 2019')}`],

  upload: ['What gets uploaded', `
${E.lead('Sound is never uploaded. Only <b>a one-line summary per minute</b> is.')}
<h4>Not uploaded</h4>
<ul class="dlist"><li>The sound itself (recordings, waveforms)</li><li>Your screen</li><li>Second-by-second records</li></ul>
<h4>Uploaded (when sync is on)</h4>
<ul class="dlist"><li>When, on which device, and for how many seconds you listened</li><li>Loudness, sharpness, amount per pitch</li><li>Volume, and whether it was earphones or speakers</li><li>Type of content like music or games (app names only if you allow it)</li></ul>
${E.ex('Even 3 hours of listening a day is about <b>180 lines</b>. Your records are locked on the server so only you can see them.')}`],

  terms: ['Terms of use', `<div class="upd">Effective October 19, 2026 · To be reviewed before public release · The Korean version prevails</div>
<h4>1. About these terms</h4><p>These are the promises between you and the SafeEar team (“the team”) when you use the SafeEar app (“the service”).</p>
<h4>2. What the service does</h4><p>It shows ear fatigue, load by pitch, change with rest, and a 10-year scenario based on your earphone and headphone habits. The numbers are reference values for comparing habits.</p>
<h4>3. Not a medical service</h4><p>It does not diagnose or treat hearing loss. If you are worried about your ears, get checked by an ENT doctor.</p>
<h4>4. Signing up</h4><p>You can sign up if you are 14 or older and agree to these terms and the handling of personal information. You can also use the app on this device without signing in.</p>
<h4>5. Please don't</h4><ul class="dlist"><li>Use someone else's account</li><li>Use the service in abnormal ways</li></ul>
<h4>6. Changes to the service</h4><p>We may change or stop features to improve the service. Important changes will be announced in the app in advance.</p>
<h4>7. Leaving</h4><p>You can delete your account in Settings at any time, and your records on the server are deleted right away.</p>
<h4>8. Responsibility</h4><p>Unless there is intent or gross negligence, the team is not responsible for decisions made based on the service's estimates or their results.</p>`],

  privacy: ['Privacy policy', `<div class="upd">Effective October 19, 2026 · To be reviewed before public release · The Korean version prevails</div>
<h4>1. What we collect</h4><ul class="dlist">
<li><b>When you sign up</b>: email, password (encrypted), name or nickname</li>
<li><b>When you sign in with Google</b>: your Google email, name, and profile picture address</li>
<li><b>Optional</b>: age group (no date of birth), weekly limit</li>
<li><b>When sync is on</b>: device name and type, one-minute summaries</li></ul>
<h4>2. How we use it</h4><ul class="dlist"><li>Signing in</li><li>Combining records from several devices for one person</li><li>Notifications</li></ul>
<h4>3. Listening records may be sensitive</h4><p>They may count as health-related information, so we ask for separate consent. They are never used to compare you with others.</p>
<h4>4. Sound and screen</h4><p>Sound is never recorded, stored, or sent. It is turned into numbers on your device every second and then discarded. Because of how system audio capture works, a screen channel opens too, but it is closed right away and never used.</p>
<h4>5. Keeping and deleting</h4><p>When you delete your account, your account and records on the server are deleted right away. In Settings you can save your records to a file or delete the records on this device.</p>
<h4>6. Service providers and server location</h4><p>Accounts and sync use Supabase. Server region: [to be filled in by the team]</p>
<h4>7. Under 14</h4><p>You cannot sign up.</p>
<h4>8. Your rights</h4><p>You can ask to see, correct, or delete your information at any time.</p>
<h4>9. Contact</h4><p>safeear@example.com</p>`],
};

/* ---------------- 日本語 ---------------- */
const J = mk('知っておきたいこと');
export const DOCS_JA: Docs = {
  ring: ['この数字は？', `
${J.lead('1週間に耳が受けても大丈夫な音の量を<b>100%</b>として、これまでにどれだけ使ったかを表します。')}
<h4>スマホのデータ量のようなものです</h4>
<p>1週間に使える量が決まっていて、<b>大きな音で聞くほど早く減ります。</b>休むと少し戻り、7日より前の記録は外れます。</p>
<h4>どれくらい聞くと100%？</h4>
<table class="dtbl">
  <tr><th>音の大きさ</th><th>1週間に</th></tr>
  <tr><td>75 dB・静かなカフェ</td><td><b>40時間</b></td></tr>
  <tr><td>80 dB・地下鉄の車内</td><td><b>13時間</b></td></tr>
  <tr><td>85 dB・にぎやかな通り</td><td><b>4時間</b></td></tr>
  <tr><td>90 dB・バイクのそば</td><td><b>1時間20分</b></td></tr>
</table>
<p>3 dB大きくなるごとに、使える時間は<b>半分</b>になります。18歳未満はこの表の厳しい基準（10代）が使われます。大人は設定で大人の基準（80 dB × 40時間）に変えられます。</p>
${J.tip('病院の聴力検査ではありません。先週の自分と比べるのに使ってください。')}
${J.src('ITU-T H.870 安全な聴取基準')}`],

  gauge: ['注意ラインと上限', `
${J.lead('<b>80%</b>で1回、<b>100%</b>で1回お知らせします。')}
<h4>注意 (80%)</h4>
<p>今週の目安が残り少ないという意味です。音量を少し下げるか、休み時間をはさみましょう。</p>
<h4>上限 (100%)</h4>
<p>今週の目安を使い切りました。設定で「「目安を使い切りました」の通知を10分押さないと音量を下げる」をオンにすると、自動で音量を下げます。</p>
${J.src('ITU-T H.870 警告基準')}`],

  kurtosis: ['音のとがりって？', `
${J.lead('同じ大きさでも、<b>「バン！」</b>と飛び出す音のほうが耳への負担が大きくなります。')}
${J.ex('静かなピアノ → <b>なめらか</b><br>ふつうの歌 → <b>ふつう</b><br>銃声のあるゲーム、ドラムソロ → <b>とがり</b>')}
<h4>だから時間を長めに数えます</h4>
<p>とがった音は短い瞬間に耳を強くたたきます。そのため1秒を長めに数えます。<b>×2.0</b>は「1秒を2秒として数えた」という意味です。</p>
${J.tip('工場の騒音の研究から生まれた方法です。音楽やゲームで正確に何倍危ないかはまだわかっていないので、「少し気をつけよう」程度に反映しています。')}
${J.src('Goley ほか 2011', 'Zhang ほか 2022')}`],

  fatigue: ['疲れが2種類ある理由', `
${J.lead('耳の疲れには<b>すぐ取れるもの</b>と<b>長く残るもの</b>があります。')}
<h4>すぐ取れる疲れ <i class="dot amber"></i></h4>
<p>イヤホンを外して<b>30分</b>休むだけで半分以上取れます。うるさい場所のあとにこもった耳がすぐ戻るのと同じです。</p>
<h4>ゆっくり取れる疲れ <i class="dot blue"></i></h4>
<p>取れるまで<b>4時間</b>以上かかります。長く聞いた日の夜まで残る疲れです。</p>
<h4>グラフの見方</h4>
<p>オレンジが疲れ全体、青がそのうちゆっくり取れる部分です。休むとオレンジが先にぐっと下がります。</p>
${J.tip('回復の速さは1人を対象にした実験の値なので、人によって違うことがあります。')}
${J.src('Patuzzi 1998')}`],

  recovery: ['休んでも0%にならない理由', `
${J.lead('聴力は戻っても、耳の中の神経のつながりは<b>回復しきらないことがあります。</b>')}
<p>大きな音のあと聞こえにくくなり、また戻るのはよくあることです。ただ、そのとき耳の中の神経のつながりの一部は戻らないことがあるという研究があります。</p>
<h4>だからこう計算します</h4>
<ul class="dlist"><li>聞いた量の<b>40%</b>は休むと取れます（30分・4時間かけて）</li><li>残りの<b>60%</b>は1週間そのまま残ります</li><li>7日たつとその日の記録が外れます</li></ul>
${J.tip('40%・60%はチームが仮に決めた割合です。研究が進めば変わることがあります。')}
${J.src('Kujawa & Liberman', 'Patuzzi 1998')}`],

  bands: ['音域グラフの見方', `
${J.lead('低い音から高い音まで、<b>どの高さをよく聞いたか</b>を表します。')}
<h4>棒1本が1つの高さです</h4>
<p>左がベースのような低い音、右がハイハットのような高い音です。棒が高いほど、その高さをよく聞いています。</p>
<h4>赤いゾーン (3〜6 kHz) を見てください</h4>
<p>耳の中の蝸牛は、ピアノの鍵盤のように場所ごとに担当する高さがあります。そのうち<b>4 kHz</b>付近（「さ」「ち」のような子音、鳥の声の高さ）を担当する部分が、騒音でいちばん先に疲れます。</p>
${J.tip('棒はいちばん高いものを100とした相対値です。イヤホン自体のEQやノイズキャンセリングは反映されません。')}
${J.src('ISO 1999', '騒音性難聴の4 kHzディップ')}`],

  future: ['10年後の音はどうやって作るの？', `
${J.lead('今のまま聞き続けたときに予想される聴力の変化を、<b>音のフィルター</b>にして聞かせます。')}
<h4>文の中の数字を押して変えます</h4>
<ul class="dlist"><li><b>何年後</b>：1年から30年まで</li><li><b>どれくらい大きく</b>：いつもより10 dB小さく〜10 dB大きく</li></ul>
<p>点線は同じ期間をいつもの音量で聞いた場合、実線は選んだ条件です。</p>
<h4>高さ（周波数）はなぜ選べないの？</h4>
<p>計算に使う国際規格の式が、<b>500 Hzから6 kHzまでの6つの高さ</b>についてだけ決められているからです。その間はつないで描いています。</p>
<h4>0に近い結果になったら</h4>
<p>今の音量が、式が変化を計算し始める大きさ（4 kHzでは75 dB）より小さいという意味です。音量を上げると違いが聞こえます。</p>
${J.tip('大人の統計から作られた式なので、あなたの耳の将来を正確に当てることはできません。年齢による変化は含まれていません。')}
${J.src('ISO 1999:2013')}`],

  tier: ['どうやって測るの？', `
${J.lead('コンピューターから出る音をそのまま受け取り、<b>1秒ごとに数字にしてすぐ捨てます。</b>')}
<h4>録音はしません</h4>
<p>音の大きさ、とがり、高さごとの量といった数字だけを残します。音そのものはどこにも保存・送信しません。</p>
<h4>大きさは推定値です</h4>
<p>同じ音量でもイヤホンによって実際の大きさは違います。そのため<b>±10 dB</b>ほどずれることがあります。設定の出力デバイスで自分のイヤホンに合わせて変えられます。</p>
<h4>数えない音</h4>
<ul class="dlist"><li>スピーカーから出た音</li><li>ミュート中の音</li><li>「10年後」で再生した音</li></ul>
${J.tip('コンピューターがイヤホンをスピーカーと誤って伝えることがあります。そのときは今日の画面で「イヤホンです」を押してください。')}`],

  basis: ['計算の根拠', `
${J.lead('画面の数字はすべて国際規格と研究論文にもとづいています。')}
<table class="dtbl">
  <tr><th>項目</th><th>根拠</th></tr>
  <tr><td>1週間の目安</td><td>ITU-T H.870</td></tr>
  <tr><td>耳に合わせた大きさ (A特性)</td><td>IEC 61672 · ISO 226</td></tr>
  <tr><td>音のとがり</td><td>Goley 2011 · Zhang 2022</td></tr>
  <tr><td>回復の速さ</td><td>Patuzzi 1998</td></tr>
  <tr><td>10年後の変化</td><td>ISO 1999:2013</td></tr>
</table>
${J.tip('ほとんどが大人を対象にした研究です。正確な損傷の量ではなく、<b>自分の習慣を比べる目安</b>として見てください。')}`],

  notmed: ['医療機器ではありません', `
${J.lead('SafeEarは耳を守る<b>習慣のサポーター</b>です。難聴を診断しません。')}
<h4>しないこと</h4>
<ul class="dlist"><li>「安全です」と言い切りません</li><li>実際の聴力は測りません</li><li>他の人と点数を比べません</li></ul>
<h4>こんなときは病院へ</h4>
<ul class="dlist"><li>耳鳴りが続くとき</li><li>こもった感じが1日以上続くとき</li><li>急に片耳が聞こえにくくなったとき（すぐに）</li></ul>`],

  nocompare: ['友だちと比べる', `
${J.lead('あえて<b>作っていません。</b>')}
<p>韓国の中高生の<b>6人に1人</b>はすでに聴力が少し落ちているという調査があります。点数で順位をつけると、その人たちにとって助けではなく傷になりかねません。</p>
<p>だからSafeEarは<b>先週の自分</b>とだけ比べます。</p>
${J.src('大韓耳鼻咽喉科学会 2017', 'ソウル大学病院 研究チーム 2019')}`],

  upload: ['サーバーに送られるもの', `
${J.lead('音は送られません。<b>1分に1行の要約</b>だけが送られます。')}
<h4>送られないもの</h4>
<ul class="dlist"><li>音そのもの（録音、波形）</li><li>画面</li><li>1秒ごとの記録</li></ul>
<h4>送られるもの（同期がオンのとき）</h4>
<ul class="dlist"><li>いつ、どのデバイスで、何秒聞いたか</li><li>音の大きさ、とがり、高さごとの量</li><li>音量、イヤホンかスピーカーか</li><li>音楽・ゲームなどの種類（アプリ名は許可したときだけ）</li></ul>
${J.ex('1日3時間聞いても<b>180行</b>ほどです。記録は自分だけが見られるようにサーバーで保護されています。')}`],

  terms: ['利用規約', `<div class="upd">施行日 2026年10月19日・公開前に要確認・韓国語版が優先されます</div>
<h4>1. この規約について</h4><p>SafeEarチーム（以下「チーム」）が作ったSafeEarアプリ（以下「サービス」）を使うときに、お互いが守る約束です。</p>
<h4>2. サービスの内容</h4><p>イヤホン・ヘッドホンの使い方から、耳の疲れ、音域別の負担、休んだときの変化、10年後のシナリオを表示します。数字は習慣を比べるための参考値です。</p>
<h4>3. 医療サービスではありません</h4><p>難聴を診断・治療しません。耳が心配なときは耳鼻咽喉科で検査を受けてください。</p>
<h4>4. 会員登録</h4><p>14歳以上で、規約と個人情報の取り扱いに同意すると登録できます。ログインしなくてもこのデバイスで使えます。</p>
<h4>5. 守ってください</h4><ul class="dlist"><li>他の人のアカウントを使わない</li><li>サービスを不正な方法で使わない</li></ul>
<h4>6. サービスの変更</h4><p>より良くするために機能を変えたり止めたりすることがあります。重要な変更はアプリで事前にお知らせします。</p>
<h4>7. 退会</h4><p>設定からいつでも退会でき、サーバーの記録はすぐに削除されます。</p>
<h4>8. 責任</h4><p>故意または重大な過失がない限り、チームはサービスの推定値をもとにした判断とその結果について責任を負いません。</p>`],

  privacy: ['プライバシーポリシー', `<div class="upd">施行日 2026年10月19日・公開前に要確認・韓国語版が優先されます</div>
<h4>1. 受け取る情報</h4><ul class="dlist">
<li><b>登録時</b>：メールアドレス、パスワード（暗号化）、名前またはニックネーム</li>
<li><b>Googleでログインするとき</b>：Googleアカウントのメール、名前、プロフィール画像のアドレス</li>
<li><b>選べるもの</b>：年代（生年月日は受け取りません）、計算の基準</li>
<li><b>同期がオンのとき</b>：デバイス名と種類、1分ごとの要約記録</li></ul>
<h4>2. 使い道</h4><ul class="dlist"><li>ログイン</li><li>複数のデバイスの記録を1人分としてまとめて計算</li><li>通知</li></ul>
<h4>3. 聞いた記録はセンシティブなことがあります</h4><p>健康に関わる情報と見なされることがあるため、別に同意をいただきます。他の人との比較には使いません。</p>
<h4>4. 音と画面</h4><p>音を録音・保存・送信しません。デバイスの中で1秒ごとに数字にしてすぐ捨てます。システム音声の取得方式のため画面の通り道も開きますが、すぐに閉じて使いません。</p>
<h4>5. 保管と削除</h4><p>退会するとサーバーのアカウントと記録をすぐに削除します。設定で記録をファイルに保存したり、このデバイスの記録を削除したりできます。</p>
<h4>6. 委託先とサーバーの場所</h4><p>アカウントと同期にSupabaseを使います。サーバーの地域：［チームが決定後に記入］</p>
<h4>7. 14歳未満</h4><p>登録できません。</p>
<h4>8. あなたの権利</h4><p>いつでも自分の情報の閲覧・訂正・削除を求めることができます。</p>
<h4>9. お問い合わせ</h4><p>safeear@example.com</p>`],
};

/* ---------------- 中文 ---------------- */
const Z = mk('请注意');
export const DOCS_ZH: Docs = {
  ring: ['这个数字是什么？', `
${Z.lead('把一周内耳朵可以承受的声音量设为 <b>100%</b>，显示到目前为止用了多少。')}
<h4>可以把它想成手机流量</h4>
<p>每周可用的量是固定的，<b>听得越大声，用得越快。</b>休息后会恢复一些，超过 7 天的记录会被移除。</p>
<h4>听多久会到 100%？</h4>
<table class="dtbl">
  <tr><th>响度</th><th>每周</th></tr>
  <tr><td>75 dB · 安静的咖啡馆</td><td><b>40 小时</b></td></tr>
  <tr><td>80 dB · 地铁车厢内</td><td><b>13 小时</b></td></tr>
  <tr><td>85 dB · 嘈杂的街道</td><td><b>4 小时</b></td></tr>
  <tr><td>90 dB · 摩托车旁</td><td><b>1 小时 20 分钟</b></td></tr>
</table>
<p>每大 3 dB，可用时间就<b>减半</b>。未满 18 岁适用表中更严格的青少年标准。成人可以在设置中改为成人标准（80 dB × 40 小时）。</p>
${Z.tip('这不是医院的听力检查。请用它和上周的自己比较。')}
${Z.src('ITU-T H.870 安全聆听标准')}`],

  gauge: ['注意线与上限', `
${Z.lead('在 <b>80%</b> 和 <b>100%</b> 时各提醒一次。')}
<h4>注意 (80%)</h4>
<p>本周建议量所剩不多。请稍微调低音量，或者安排一些休息。</p>
<h4>上限 (100%)</h4>
<p>本周建议量已用完。在设置中打开“‘已用完建议量’提醒 10 分钟未点击时降低音量”，SafeEar 会自动调低音量。</p>
${Z.src('ITU-T H.870 警告标准')}`],

  kurtosis: ['什么是声音尖锐度？', `
${Z.lead('同样的响度下，<b>“砰！”</b>一下突然出现的声音对耳朵负担更大。')}
${Z.ex('舒缓的钢琴 → <b>柔和</b><br>普通歌曲 → <b>一般</b><br>有枪声的游戏、鼓独奏 → <b>尖锐</b>')}
<h4>所以把时间算长一些</h4>
<p>尖锐的声音会在很短的瞬间重重地冲击耳朵，所以 1 秒会算得更长。<b>×2.0</b> 表示“把 1 秒算作 2 秒”。</p>
${Z.tip('这种方法来自工厂噪声研究。音乐和游戏到底危险几倍目前还不清楚，所以只作为“多注意一点”来体现。')}
${Z.src('Goley 等 2011', 'Zhang 等 2022')}`],

  fatigue: ['为什么有两种疲劳', `
${Z.lead('耳朵的疲劳有<b>很快恢复的</b>和<b>长时间残留的</b>两种。')}
<h4>很快恢复的疲劳 <i class="dot amber"></i></h4>
<p>摘下耳机休息 <b>30 分钟</b>，一半以上就能恢复。就像去过嘈杂的地方后，闷住的耳朵很快就好了一样。</p>
<h4>缓慢恢复的疲劳 <i class="dot blue"></i></h4>
<p>需要 <b>4 小时</b>以上才能恢复。是听了很久的那天，到晚上还残留的疲劳。</p>
<h4>如何看图</h4>
<p>橙色区域是全部疲劳，蓝色区域是其中缓慢恢复的部分。休息时橙色会先明显下降。</p>
${Z.tip('恢复速度来自以一个人为对象的实验，因此可能因人而异。')}
${Z.src('Patuzzi 1998')}`],

  recovery: ['为什么休息后不会归零', `
${Z.lead('即使听力恢复了，耳内的神经连接也<b>可能恢复得不完全。</b>')}
<p>听了大声的声音后暂时听不清、然后又恢复，是很常见的。但有研究指出，这时耳内的一部分神经连接可能无法恢复。</p>
<h4>所以这样计算</h4>
<ul class="dlist"><li>所听量的 <b>40%</b> 会随休息消退（分 30 分钟和 4 小时两段）</li><li>其余 <b>60%</b> 会保留一周</li><li>7 天后当天的记录会被移除</li></ul>
${Z.tip('40% · 60% 是团队暂定的比例，随着研究进展可能会改变。')}
${Z.src('Kujawa & Liberman', 'Patuzzi 1998')}`],

  bands: ['如何看音域图', `
${Z.lead('显示从低音到高音，<b>你最常听哪个音高</b>。')}
<h4>每根柱子代表一个音高</h4>
<p>左边是像贝斯一样的低音，右边是像踩镲一样的高音。柱子越高，说明你听那个音高越多。</p>
<h4>请留意红色区间 (3–6 kHz)</h4>
<p>耳内的耳蜗像钢琴键一样，每个位置负责一个音高。其中负责 <b>4 kHz</b> 附近（像“s”“ch”这样的辅音、鸟叫声）的部分最先被噪声累坏。</p>
${Z.tip('柱子是把最高的设为 100 的相对值。耳机自带的 EQ 和降噪不计入。')}
${Z.src('ISO 1999', '噪声性听力损失 4 kHz 凹陷')}`],

  future: ['10 年后的声音是怎么做的？', `
${Z.lead('把按现在的方式继续听时预计的听力变化，做成<b>声音滤镜</b>播放给你听。')}
<h4>点击句子里的数字来更改</h4>
<ul class="dlist"><li><b>几年后</b>：1 年到 30 年</li><li><b>多大声</b>：比平时小 10 dB 到大 10 dB</li></ul>
<p>虚线是同一时期以平时音量收听的情况，实线是你选择的条件。</p>
<h4>为什么不能选音高（频率）？</h4>
<p>计算所用的国际标准公式只规定了 <b>500 Hz 到 6 kHz 的 6 个音高</b>，中间的部分是连起来画的。</p>
<h4>如果结果接近 0</h4>
<p>说明你现在的音量低于公式开始计算变化的响度（4 kHz 时为 75 dB）。调高音量就能听出差别。</p>
${Z.tip('这个公式来自成人的统计数据，无法准确预测你自己耳朵的未来，也不包括随年龄增长的变化。')}
${Z.src('ISO 1999:2013')}`],

  tier: ['如何测量声音？', `
${Z.lead('直接接收电脑发出的声音，<b>每秒转换成数字后立即丢弃。</b>')}
<h4>不录音</h4>
<p>只保留响度、尖锐度、各音高的量等数字。声音本身不会保存或发送到任何地方。</p>
<h4>响度是估计值</h4>
<p>同样的音量，不同耳机的实际响度不同，所以可能有 <b>±10 dB</b> 左右的误差。可以在设置的输出设备中按自己的耳机调整。</p>
<h4>不计入的声音</h4>
<ul class="dlist"><li>从扬声器播放的声音</li><li>静音时的声音</li><li>在“10年后”中播放的声音</li></ul>
${Z.tip('电脑有时会把耳机误报为扬声器。这时请在今天页面点击“这是耳机”。')}`],

  basis: ['计算依据', `
${Z.lead('页面上的所有数字都来自国际标准和研究论文。')}
<table class="dtbl">
  <tr><th>项目</th><th>依据</th></tr>
  <tr><td>每周建议量</td><td>ITU-T H.870</td></tr>
  <tr><td>按人耳加权的响度 (A 计权)</td><td>IEC 61672 · ISO 226</td></tr>
  <tr><td>声音尖锐度</td><td>Goley 2011 · Zhang 2022</td></tr>
  <tr><td>恢复速度</td><td>Patuzzi 1998</td></tr>
  <tr><td>10 年后的变化</td><td>ISO 1999:2013</td></tr>
</table>
${Z.tip('这些研究大多以成人为对象。请把数字当作<b>比较自己习惯的参考</b>，而不是准确的损伤量。')}`],

  notmed: ['非医疗器械', `
${Z.lead('SafeEar 是保护耳朵的<b>习惯助手</b>，不诊断听力损失。')}
<h4>不会做的事</h4>
<ul class="dlist"><li>不会断言“很安全”</li><li>不测量真实听力</li><li>不和别人比较分数</li></ul>
<h4>出现这些情况请就医</h4>
<ul class="dlist"><li>耳鸣持续不断</li><li>闷堵感持续超过一天</li><li>突然一侧听不清（请立即就医）</li></ul>`],

  nocompare: ['和朋友比较', `
${Z.lead('我们<b>特意没有做</b>这个功能。')}
<p>有调查显示，韩国初高中生中约<b>每 6 人就有 1 人</b>听力已经略有下降。用分数排名，对这些同学来说可能不是帮助而是伤害。</p>
<p>所以 SafeEar 只和<b>上周的你</b>比较。</p>
${Z.src('大韩耳鼻咽喉科学会 2017', '首尔大学医院研究团队 2019')}`],

  upload: ['上传到服务器的内容', `
${Z.lead('声音不会上传，只上传<b>每分钟一行的摘要</b>。')}
<h4>不上传的内容</h4>
<ul class="dlist"><li>声音本身（录音、波形）</li><li>屏幕</li><li>每秒的记录</li></ul>
<h4>上传的内容（开启同步时）</h4>
<ul class="dlist"><li>何时、在哪台设备上、听了几秒</li><li>响度、尖锐度、各音高的量</li><li>音量，是耳机还是扬声器</li><li>音乐、游戏等类型（应用名称仅在允许时上传）</li></ul>
${Z.ex('即使一天听 3 小时也只有约 <b>180 行</b>。服务器对你的记录加了锁，只有你自己能看到。')}`],

  terms: ['使用条款', `<div class="upd">生效日期 2026 年 10 月 19 日 · 公开发布前需审核 · 以韩文版为准</div>
<h4>1. 关于本条款</h4><p>这是你在使用 SafeEar 团队（以下称“团队”）开发的 SafeEar 应用（以下称“服务”）时，双方共同遵守的约定。</p>
<h4>2. 服务内容</h4><p>根据耳机使用习惯，显示耳朵疲劳度、各音域负担、休息后的变化以及 10 年后的情景。数字是用于比较习惯的参考值。</p>
<h4>3. 不是医疗服务</h4><p>不诊断或治疗听力损失。如果担心耳朵，请到耳鼻喉科检查。</p>
<h4>4. 注册</h4><p>年满 14 岁并同意本条款和个人信息处理即可注册。不登录也可以在本设备上使用。</p>
<h4>5. 请遵守</h4><ul class="dlist"><li>不使用他人账号</li><li>不以不正当方式使用服务</li></ul>
<h4>6. 服务变更</h4><p>为了改进服务，我们可能更改或停止某些功能。重要变更会提前在应用中通知。</p>
<h4>7. 注销</h4><p>可以随时在设置中注销，服务器上的记录会立即删除。</p>
<h4>8. 责任</h4><p>除故意或重大过失外，团队不对依据服务估计值所做的判断及其结果承担责任。</p>`],

  privacy: ['隐私政策', `<div class="upd">生效日期 2026 年 10 月 19 日 · 公开发布前需审核 · 以韩文版为准</div>
<h4>1. 收集的信息</h4><ul class="dlist">
<li><b>注册时</b>：邮箱、密码（加密）、名字或昵称</li>
<li><b>使用 Google 登录时</b>：Google 账号的邮箱、名字、头像地址</li>
<li><b>可选</b>：年龄段（不收集出生日期）、计算标准</li>
<li><b>开启同步时</b>：设备名称和类型、每分钟摘要记录</li></ul>
<h4>2. 用途</h4><ul class="dlist"><li>登录</li><li>将多台设备的记录合并为同一人计算</li><li>通知</li></ul>
<h4>3. 收听记录可能较为敏感</h4><p>它可能被视为与健康相关的信息，因此会单独征求同意。不会用于和他人比较。</p>
<h4>4. 声音与屏幕</h4><p>不录制、保存或发送声音。在设备上每秒转换成数字后立即丢弃。由于系统声音采集方式的原因，屏幕通道也会一并打开，但会立即关闭且不使用。</p>
<h4>5. 保存与删除</h4><p>注销后会立即删除服务器上的账号和记录。可以在设置中将记录保存为文件，或删除本设备的记录。</p>
<h4>6. 受托方与服务器位置</h4><p>账号和同步使用 Supabase。服务器地区：［由团队确定后填写］</p>
<h4>7. 未满 14 岁</h4><p>无法注册。</p>
<h4>8. 你的权利</h4><p>可以随时要求查看、更正或删除你的信息。</p>
<h4>9. 联系方式</h4><p>safeear@example.com</p>`],
};

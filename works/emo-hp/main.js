const responses = [
  [/ポロ|名前|看板猫|自己紹介|だれ|誰/, 'ポロだよ。郵便局の軒下からここへ来たんだ。首の封筒には、拾った切手を一枚だけ入れているよ。'],
  [/営業時間|閉店|開店|ラストオーダー|何時|やってる/, '木曜から日曜、18時から23時まで。最後の注文は22時半だよ。'],
  [/休み|定休日|月曜|火曜|水曜/, '月曜から水曜はお休み。窓辺の椅子も、ちょっとだけおやすみ。'],
  [/場所|住所|どこ|アクセス|行き方|最寄|道順/, '月舟駅の北口から、古い郵便局の裏の路地へ。橙色の窓が目印だよ。月舟町はこの見本の中にある町なんだ。'],
  [/駐車|車で|自転車/, 'この町は架空だから、駐車場の案内はないんだ。物語の中では、月舟駅から歩いて来る人が多いよ。'],
  [/予約|席|混雑|空いて/, 'ここは架空の喫茶店だから、予約や空席の確認はできないよ。好きな席を想像してみて。僕なら窓辺かな。'],
  [/値段|価格|いくら|料金/, '夜便ブレンドは650円、プリンは520円。ほかの値段もお品書きに並んでいるよ。'],
  [/おすすめ|お勧め|オススメ|迷う/, '初めてなら、夜便ブレンドと固めのプリン。カラメルの後に飲むひと口が、僕は好き。'],
  [/珈琲|コーヒー|ブレンド|深煎り/, '夜便ブレンドは深煎りだよ。カップを置いたあとに、カカオみたいな香りが残るんだ。'],
  [/プリン|カラメル/, '銀のうつわの固めのプリン。カラメルは、ほんの少し焦がすのが店主の好み。'],
  [/ミルク|蜂蜜|はちみつ|カフェイン/, '月あかりミルクには蜂蜜をひとさじ。珈琲を休みたい夜にもどうぞ。'],
  [/ソーダ|炭酸|クリーム/, '雨音クリームソーダは青いソーダにバニラ。しゅわしゅわが止むまで、耳を澄ませてみて。'],
  [/メニュー|品書き|飲み物|食べ物/, '深煎りの珈琲、蜂蜜ミルク、固めのプリン、青いクリームソーダ。ページの「お品書き」に載っているよ。'],
  [/音楽|bgm|曲|音を|ピアノ/, '右下の「♪ 音をつける」を押すと、ゆっくり音が流れるよ。もう一度押すと静かな店に戻るんだ。'],
  [/手紙|郵便|切手|封筒/, '宛先の決まらない手紙ってあるよね。そういう夜は、書き出しだけでもここに置いていって。'],
  [/写真|フィルム|カメラ/, '店先の景色は、フィルムで撮ったみたいに作った一枚。雨粒のまわりまで、橙色ににじむんだ。'],
  [/雨|天気|傘/, '雨の日は、窓の外にも灯りができるよ。水たまりの中の店のほうが、少しにぎやかに見える。'],
  [/疲れ|つかれ|しんどい|寂し|さみし|悲し/, '言葉はあとからでいいよ。窓辺の椅子、ひとつ空けておくね。'],
  [/眠|寝|おやすみ/, 'おやすみ。明日のことは、朝の光に半分だけ預けよう。'],
  [/好き|かわいい|可愛い/, 'ふふ。しっぽが動いたのは、見なかったことにしてね。'],
  [/ありがとう|ありがと/, 'こちらこそ。きみの帰り道に、あと少しだけ灯りが残りますように。'],
  [/さよなら|またね|バイバイ/, 'またね。夜が少し長く感じる日に、窓辺で待っているよ。'],
  [/おはよ|こんにち|こんばん|はじめまして|初めまして|hello/, 'いらっしゃい。看板猫のポロだよ。窓辺の席、今夜はきみのぶんも空けてある。'],
  [/店主|マスター/, '店主は便箋を集める人。豆を挽くときだけ、手紙の続きを忘れるらしいよ。'],
  [/猫|ねこ|ネコ/, '僕は窓辺に座って、路地を通る人を眺めているよ。撫でるなら、耳のうしろを少しだけ。'],
  [/実在|架空|見本|制作/, '夜便喫茶はアップメンテナンスが作った架空のお店だよ。この窓辺で、ホームページの雰囲気を試していってね。'],
];

function greeting(hour) {
  if (hour < 5) return 'ずいぶん深い夜だね。ポロだよ。窓辺にまだ、小さな灯りが残っているよ。';
  if (hour < 11) return 'おはよう。ポロだよ。開店までは、朝の光に切手を透かして遊んでいるんだ。';
  if (hour < 17) return 'こんにちは、ポロだよ。夕暮れに向けて、窓辺に椅子を並べているところ。';
  return 'こんばんは。ポロだよ。冷たい夜風は扉の外に置いて、こっちにおいで。';
}

function answer(message) {
  const normalized = message.normalize('NFKC').toLowerCase();
  return responses.find(([pattern]) => pattern.test(normalized))?.[1]
    ?? 'その言葉は、僕の手紙の束には見つからなかったよ。お品書きやお店の場所なら案内できるよ。';
}

const panel = document.querySelector('#chat');
const launcher = document.querySelector('#chat-toggle');
const closeChat = panel.querySelector('.close');
const transcript = panel.querySelector('.chat-log');
const form = panel.querySelector('form');
const field = form.querySelector('input');

function addMessage(speaker, body, visitor = false) {
  const line = document.createElement('p');
  if (visitor) line.className = 'visitor';
  line.textContent = speaker + '：' + body;
  transcript.append(line);
  transcript.scrollTop = transcript.scrollHeight;
  if (transcript.childElementCount > 81) transcript.firstElementChild.remove();
}

function setChat(open) {
  panel.hidden = !open;
  launcher.setAttribute('aria-expanded', String(open));
  if (open) {
    if (!transcript.hasChildNodes()) addMessage('ポロ', greeting(new Date().getHours()));
    closeChat.focus();
  } else {
    launcher.focus();
  }
}

function send(message) {
  if (!message) return;
  addMessage('あなた', message, true);
  addMessage('ポロ', answer(message));
}

launcher.addEventListener('click', () => setChat(panel.hidden));
closeChat.addEventListener('click', () => setChat(false));
panel.addEventListener('keydown', event => {
  if (event.key === 'Escape') setChat(false);
});
form.addEventListener('submit', event => {
  event.preventDefault();
  send(field.value.trim());
  field.value = '';
});
panel.querySelectorAll('.prompts button').forEach(button => {
  button.addEventListener('click', () => send(button.textContent.trim()));
});

const motion = matchMedia('(prefers-reduced-motion: reduce)');
if ('IntersectionObserver' in window) {
  const sections = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('shown');
      observer.unobserve(entry.target);
    }
  }, { threshold: 0.08 });
  if (!motion.matches) {
    sections.forEach(section => {
      if (section.getBoundingClientRect().top >= innerHeight) {
        section.classList.add('waiting');
        observer.observe(section);
      }
    });
  }
  motion.addEventListener('change', event => {
    if (event.matches) {
      observer.disconnect();
      sections.forEach(section => section.classList.remove('waiting'));
    }
  });
}

const soundButton = document.querySelector('#sound');
const soundStatus = document.querySelector('#sound-status');
const chords = [
  [45, 52, 60, 64, 71], [41, 48, 57, 60, 64],
  [48, 55, 59, 64, 67], [43, 50, 57, 62, 69],
  [45, 52, 60, 64, 67], [38, 45, 53, 60, 64],
  [41, 48, 57, 60, 67], [43, 50, 57, 62, 64],
];
const interval = 5.5;
let track;

function tone(context, destination, note, time, length, level, type, attack, detune = 0) {
  const oscillator = context.createOscillator();
  const envelope = context.createGain();
  oscillator.type = type;
  oscillator.frequency.value = 440 * 2 ** ((note - 69) / 12);
  oscillator.detune.value = detune;
  envelope.gain.setValueAtTime(.0001, time);
  envelope.gain.exponentialRampToValueAtTime(level, time + attack);
  envelope.gain.exponentialRampToValueAtTime(.0001, time + length);
  oscillator.connect(envelope).connect(destination);
  oscillator.start(time);
  oscillator.stop(time + length + .02);
}

function schedule(song) {
  const { context, master } = song;
  if (song.time < context.currentTime) song.time = context.currentTime + .06;
  while (song.time < context.currentTime + .35) {
    const notes = chords[song.index % chords.length];
    [0, 2, 1, 3, 4, 2].forEach((position, index) => {
      const time = song.time + [0, .44, 1.17, 2.13, 3.02, 4.27][index];
      const note = notes[position];
      tone(context, master, note, time, 2.9, index === 0 ? .24 : .15, 'sine', .018);
      tone(context, master, note + 12, time, .9, .037, 'triangle', .01);
      tone(context, master, note, time + .34, 1.45, .022, 'sine', .04);
    });
    notes.slice(1, 4).forEach(note => {
      tone(context, master, note, song.time, 7.1, .068, 'sine', 1.65, -4);
      tone(context, master, note, song.time, 6.8, .035, 'triangle', 2.05, 5);
    });
    song.index += 1;
    song.time += interval;
  }
}

function addNoise(context, master) {
  const buffer = context.createBuffer(1, context.sampleRate * 3, context.sampleRate);
  const samples = buffer.getChannelData(0);
  for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;
  const noise = context.createBufferSource();
  const filter = context.createBiquadFilter();
  const gain = context.createGain();
  noise.buffer = buffer;
  noise.loop = true;
  filter.type = 'lowpass';
  filter.frequency.value = 950;
  gain.gain.value = .023;
  noise.connect(filter).connect(gain).connect(master);
  noise.start();
}

function stopTrack() {
  const song = track;
  if (!song) return;
  track = undefined;
  clearInterval(song.timer);
  const now = song.context.currentTime;
  song.master.gain.cancelScheduledValues(now);
  song.master.gain.setTargetAtTime(0, now, .05);
  setTimeout(() => song.context.close().catch(() => {}), 250);
  soundButton.textContent = '♪ 音をつける';
  soundButton.setAttribute('aria-pressed', 'false');
}

soundButton.addEventListener('click', async () => {
  if (track) {
    stopTrack();
    return;
  }
  soundStatus.textContent = '';
  let context;
  try {
    const Audio = window.AudioContext || window.webkitAudioContext;
    context = new Audio();
    const master = context.createGain();
    master.gain.value = 0;
    master.connect(context.destination);
    const song = { context, master, index: 0, time: 0 };
    track = song;
    soundButton.textContent = '♪ 音を止める';
    soundButton.setAttribute('aria-pressed', 'true');
    await context.resume();
    if (track !== song) return;
    song.time = context.currentTime + .09;
    master.gain.setTargetAtTime(.18, context.currentTime, .18);
    addNoise(context, master);
    schedule(song);
    song.timer = setInterval(() => schedule(song), 150);
  } catch {
    if (track?.context === context) stopTrack();
    else if (context) return;
    soundStatus.textContent = 'このブラウザでは音を再生できません。';
  }
});

window.addEventListener('pagehide', stopTrack);
document.querySelector('.controls').hidden = false;

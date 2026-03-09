// Web Audio APIを使った効果音生成（外部ファイル不要）

let audioContext: AudioContext | null = null;

// AudioContextを取得（iPad対応：ユーザー操作後に初期化）
function getAudioContext(): AudioContext {
  if (!audioContext) {
    audioContext = new AudioContext();
  }
  return audioContext;
}

// 正解の効果音（明るいピンポン音）
export function playCorrectSound() {
  try {
    const ctx = getAudioContext();

    // 1音目：高めの「ピン」
    const osc1 = ctx.createOscillator();
    const gain1 = ctx.createGain();
    osc1.type = "sine";
    osc1.frequency.setValueAtTime(880, ctx.currentTime); // A5
    gain1.gain.setValueAtTime(0.3, ctx.currentTime);
    gain1.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.15);
    osc1.connect(gain1);
    gain1.connect(ctx.destination);
    osc1.start(ctx.currentTime);
    osc1.stop(ctx.currentTime + 0.15);

    // 2音目：さらに高い「ポン」（少し遅らせる）
    const osc2 = ctx.createOscillator();
    const gain2 = ctx.createGain();
    osc2.type = "sine";
    osc2.frequency.setValueAtTime(1318.5, ctx.currentTime + 0.12); // E6
    gain2.gain.setValueAtTime(0, ctx.currentTime);
    gain2.gain.setValueAtTime(0.3, ctx.currentTime + 0.12);
    gain2.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.35);
    osc2.connect(gain2);
    gain2.connect(ctx.destination);
    osc2.start(ctx.currentTime + 0.12);
    osc2.stop(ctx.currentTime + 0.35);
  } catch {
    // 音声再生に失敗しても機能に影響しない
  }
}

// 不正解の効果音（低めの「ブッブー」音）
export function playWrongSound() {
  try {
    const ctx = getAudioContext();

    // 低い「ブッ」音を2回
    for (let i = 0; i < 2; i++) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "square";
      const startTime = ctx.currentTime + i * 0.18;
      osc.frequency.setValueAtTime(200, startTime);
      osc.frequency.linearRampToValueAtTime(150, startTime + 0.12);
      gain.gain.setValueAtTime(0.15, startTime);
      gain.gain.exponentialRampToValueAtTime(0.01, startTime + 0.12);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(startTime);
      osc.stop(startTime + 0.12);
    }
  } catch {
    // 音声再生に失敗しても機能に影響しない
  }
}

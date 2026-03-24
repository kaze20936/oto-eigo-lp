export default function LandingPage() {
  return (
    <main className="min-h-screen bg-[#0a0f1e] text-white overflow-x-hidden">

      {/* ========== Hero ========== */}
      <section className="relative flex min-h-screen flex-col items-center justify-center text-center px-6 overflow-hidden">
        {/* 背景グロー */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/2 left-1/4 w-64 h-64 bg-blue-400/5 rounded-full blur-2xl pointer-events-none" />

        {/* 落下するノーツ（デコ） */}
        {[
          { char: "a", left: "10%", delay: "0s", dur: "4s" },
          { char: "p", left: "25%", delay: "0.8s", dur: "3.5s" },
          { char: "p", left: "50%", delay: "1.6s", dur: "4.5s" },
          { char: "l", left: "70%", delay: "0.4s", dur: "3.8s" },
          { char: "e", left: "85%", delay: "1.2s", dur: "4.2s" },
        ].map((n, i) => (
          <div
            key={i}
            className="absolute top-0 font-mono font-bold text-lg rounded-xl px-3 py-2 text-white pointer-events-none"
            style={{
              left: n.left,
              background: "rgba(37,99,235,0.25)",
              border: "1px solid rgba(96,165,250,0.3)",
              animation: `note-fall ${n.dur} ${n.delay} ease-in infinite`,
            }}
          >
            {n.char}
          </div>
        ))}

        <div className="relative z-10 flex flex-col items-center gap-6 max-w-3xl">
          <p className="text-6xl font-black tracking-widest glow-text" style={{ color: "#60a5fa" }}>
            🎵 音英gaming
          </p>
          <h1 className="text-4xl md:text-5xl font-black leading-tight">
            音に乗せて、<br />英単語を制覇しろ。
          </h1>
          <p className="text-lg text-slate-400 max-w-md">
            音ゲー感覚でリズムよく英単語を覚える、<br />まったく新しい英語学習アプリ
          </p>
          <a
            href="https://oto-eigo-gaming.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 rounded-2xl bg-blue-600 px-10 py-4 text-lg font-bold text-white hover:bg-blue-500 transition-all hover:scale-105 shadow-lg shadow-blue-500/30"
          >
            今すぐ無料で遊ぶ →
          </a>
          <p className="text-xs text-slate-500">登録不要・ゲストプレイOK</p>
        </div>

        {/* 下スクロール促進 */}
        <div className="absolute bottom-10 flex flex-col items-center gap-2 text-slate-500">
          <p className="text-xs tracking-widest">SCROLL</p>
          <div className="w-px h-10 bg-gradient-to-b from-slate-500 to-transparent" />
        </div>
      </section>

      {/* ========== 特徴3つ ========== */}
      <section className="px-6 py-24 max-w-4xl mx-auto">
        <h2 className="text-center text-3xl font-black mb-16 text-white">
          なぜ<span className="text-blue-400">音英gaming</span>なのか
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              icon: "🎵",
              title: "音ゲー感覚で楽しい",
              desc: "ノーツが降ってくるリズムゲームで英単語を入力。勉強じゃなくてゲームとして楽しめるにゃ",
            },
            {
              icon: "📚",
              title: "本格的な単語学習",
              desc: "TOEIC・英検・日常会話など目標に合わせた単語を出題。レベルも自分で選べるにゃ",
            },
            {
              icon: "🔥",
              title: "継続できる仕組み",
              desc: "毎日の学習ストリークやポイントで継続をサポート。カレンダーで達成感を可視化するにゃ",
            },
          ].map((f, i) => (
            <div
              key={i}
              className="rounded-2xl border border-white/10 bg-white/5 p-8 flex flex-col gap-4 hover:border-blue-400/40 hover:bg-blue-500/5 transition-all"
            >
              <span className="text-4xl">{f.icon}</span>
              <h3 className="text-xl font-bold">{f.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ========== 使い方 ========== */}
      <section className="px-6 py-24 bg-white/3">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-center text-3xl font-black mb-16">
            <span className="text-blue-400">3ステップ</span>で始められるにゃ
          </h2>
          <div className="flex flex-col md:flex-row items-center gap-4">
            {[
              { step: "01", title: "アプリを開く", desc: "登録不要！ゲストボタンを押すだけですぐ遊べるにゃ" },
              { step: "02", title: "目標を選ぶ", desc: "TOEIC・英検・日常会話など自分の目標に合わせて設定にゃ" },
              { step: "03", title: "ゲームスタート", desc: "ノーツが降ってきたら英単語をタイピング！得点を稼ごうにゃ" },
            ].map((s, i) => (
              <div key={i} className="flex md:flex-col items-center gap-4 flex-1">
                <div className="flex flex-col items-center gap-3 flex-1 text-center">
                  <div className="w-14 h-14 rounded-full bg-blue-600 flex items-center justify-center text-lg font-black">
                    {s.step}
                  </div>
                  <h3 className="font-bold text-lg">{s.title}</h3>
                  <p className="text-slate-400 text-sm">{s.desc}</p>
                </div>
                {i < 2 && (
                  <div className="text-blue-400 text-2xl md:hidden">↓</div>
                )}
                {i < 2 && (
                  <div className="hidden md:block text-blue-400 text-2xl">→</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== CTA ========== */}
      <section className="relative px-6 py-32 text-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-blue-900/20 to-transparent pointer-events-none" />
        <div className="relative z-10 flex flex-col items-center gap-6 max-w-xl mx-auto">
          <p className="text-5xl">🎮</p>
          <h2 className="text-4xl font-black">さあ、始めよう。</h2>
          <p className="text-slate-400">登録不要・完全無料でプレイできるにゃ</p>
          <a
            href="https://oto-eigo-gaming.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-2xl bg-blue-600 px-12 py-4 text-xl font-black text-white hover:bg-blue-500 transition-all hover:scale-105 shadow-xl shadow-blue-500/30"
          >
            無料で遊ぶ →
          </a>
        </div>
      </section>

      {/* ========== フッター ========== */}
      <footer className="text-center py-8 text-xs text-slate-600 border-t border-white/5">
        © 2026 音英gaming
      </footer>

    </main>
  );
}

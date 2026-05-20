import { useState } from "react";

export default function MedicalFutureTechShowcase() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const particleArray = Array.from({ length: 28 });

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };
  const products = [
    {
      title: "智慧照護床",
      subtitle: "AI 智慧照護病床",
      desc: "離床偵測、翻身提醒、睡眠監測與 AI 健康數據整合。",
      image:
        "/images/bed.jpg",
    },
    {
      title: "智慧護理車",
      subtitle: "移動支援智慧科技",
      desc: "團體握力訓練、健康量測與數據上傳整合平台。",
      image:
        "https://images.unsplash.com/photo-1581595219315-a187dd40c322?q=80&w=1400&auto=format&fit=crop",
    },
    {
      title: "AI 生理監測",
      subtitle: "智慧健康監測",
      desc: "即時血氧、心率、體溫與異常警示分析。",
      image:
        "https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=1400&auto=format&fit=crop",
    },
    {
      title: "復能訓練系統",
      subtitle: "智慧復能科技",
      desc: "結合 AI 與數據分析的智慧復能設備。",
      image:
        "https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=1400&auto=format&fit=crop",
    },
    
  ];



const equipments = [
  {
    title: "智慧額溫槍",
    desc: "非接觸快速量測，即時同步健康平台。",
    image: "/images/01額溫.jpg",
  },
  {
    title: "智慧血氧機",
    desc: "即時監測血氧變化，異常立即通知。",
    image: "/images/01血氧.jpg",
  },
  {
    title: "藍牙血壓機",
    desc: "自動記錄量測數據，建立長期健康趨勢。",
    image: "/images/01血壓.jpg",
  },
  {
    title: "智慧感應器",
    desc: "離床、翻身與異常活動全天候監測。",
    image: "/images/01感應器.jpg",
  },
  {
    title: "復能腳踏車",
    desc: "提升長者下肢循環與自主復健意願。",
    image: "/images/01腳踏車.jpg",
  },
  {
  title: "智慧握力機",
  desc: "智慧握力評估與肌力訓練，提升長者上肢復能與健康監測。",
  image: "/images/01握力器.png",
  },
];

  const smartBedFeatures = [
  {
    title: "離床偵測",
    image: "/images/1.png",
  },
  {
    title: "翻身提醒",
    image: "/images/2.png",
  },
  {
    title: "久臥監測",
    image: "/images/3.png",
  },
  {
    title: "睡眠品質偵測",
    image: "/images/4.png",
  },
  {
    title: "握力測試",
    image: "/images/5.png",
  },
  {
    title: "腿部復能訓練",
    image: "/images/6.png",
  },
  {
    title: "互動關懷",
    image: "/images/7.png",
  },
  {
    title: "LINE 異常通知",
    image: "/images/8.png",
  },
];

  const effectCards = [
    {
      value: "↓80%",
      title: "跌倒與壓瘡風險",
      desc: "即時偵測與自動通知大幅降低照護意外發生率。",
    },
    {
      value: "24/7",
      title: "全天候數據追蹤",
      desc: "AI 持續分析健康數據與異常狀況。",
    },
    {
      value: "↑65%",
      title: "復健參與意願",
      desc: "遊戲化互動訓練提升長者主動參與。",
    },
  ];

  const hospitals = [
    "🚶住宿型長照機構",
    "🏥護理之家",
    "☀️日照中心",
    "🏠居家照護",
    "🚶社區復能中心",
    "❤️診所健康管理",
  ];

  return (
    <div className="min-h-screen snap-y snap-mandatory overflow-x-hidden overflow-y-auto bg-[#111827] text-[#F8FAFC] scroll-smooth">
      <div className="fixed inset-0 -z-10 overflow-hidden">
        {particleArray.map((_, index) => (
          <div
            key={index}
            className="absolute animate-pulse rounded-full bg-[#D6C6A5]/20 blur-xl"
            style={{
              width: `${8 + (index % 5) * 6}px`,
              height: `${8 + (index % 5) * 6}px`,
              left: `${(index * 13) % 100}%`,
              top: `${(index * 17) % 100}%`,
              animationDuration: `${3 + (index % 5)}s`,
            }}
          />
        ))}
        <div className="absolute left-1/2 top-[-180px] h-[700px] w-[700px] -translate-x-1/2 rounded-full bg-[#D6C6A5]/10 blur-3xl" />
        <div className="absolute bottom-[-120px] right-[-100px] h-[500px] w-[500px] rounded-full bg-[#A8C3B0]/10 blur-3xl" />
      </div>

      <header className="fixed left-0 top-0 z-50 w-full border-b border-white/10 bg-[#1B2431]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <div>
            <h1 className="cursor-pointer text-2xl font-black tracking-[0.25em] text-[#D6C6A5] transition duration-500 hover:scale-105 hover:text-[#F3E7CA] hover:drop-shadow-[0_0_18px_rgba(214,198,165,0.7)]">
              NETOWN
            </h1>
            <p className="text-xs tracking-[0.18em] text-[#D9E1E8]/60">
              Healthcare Experience
            </p>
          </div>

          <nav className="hidden items-center gap-8 text-sm text-[#D9E1E8]/75 md:flex">
            <a href="#products" className="transition hover:text-[#D6C6A5]">
              產品介紹
            </a>
            <a href="#smartbed" className="transition hover:text-[#D6C6A5]">
              智慧病床
            </a>
            <a href="#dashboard" className="transition hover:text-[#D6C6A5]">
              AI 平台
            </a>
            <a href="#equipments" className="transition hover:text-[#D6C6A5]">
              配備
            </a>
            <a href="#cases" className="transition hover:text-[#D6C6A5]">
              合作案例
            </a>
          </nav>
        </div>
      </header>

      <section className="relative flex min-h-screen snap-start items-center justify-center overflow-hidden px-6 pt-28">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=2000&auto=format&fit=crop"
            alt="智慧病床"
            className="h-full w-full scale-110 object-cover opacity-20 transition-transform duration-[4000ms] hover:scale-125"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-[#1F2937]/95 via-[#2D3748]/90 to-[#1F2937]/95" />
        </div>

        <div className="relative z-10 mx-auto max-w-6xl animate-[fadeIn_1.5s_ease] text-center">
          <div className="mb-8 inline-flex rounded-full border border-[#D6C6A5]/20 bg-[#D6C6A5]/10 px-6 py-3 text-sm font-semibold text-[#D6C6A5] backdrop-blur-xl">
            智慧照護 × 醫療科技 × AI 健康管理
          </div>

          <h1 className="mb-6 text-4xl font-black leading-[1.1] tracking-tight text-white md:text-6xl">
            真茂科技｜智慧病床市場開發企劃
          </h1>

          <p className="mx-auto mb-12 max-w-4xl text-xl leading-relaxed text-[#E5E7EB]/85 md:text-3xl">
            不只是一張床，而是一套沉浸式健康管理系統。
          </p>

          <div className="flex flex-wrap items-center justify-center gap-5">
            <button
              onClick={() => {
                document
                  .getElementById("contact")
                  ?.scrollIntoView({
                    behavior: "smooth",
                  });
                  }}
                  className="rounded-2xl bg-[#D6C6A5] px-8 py-5 text-lg font-bold text-[#1B2431] transition duration-300 hover:-translate-y-1 hover:bg-[#E6D6B5]"
                  >
                  立即預約體驗
            </button>

            <button
              onClick={() => {
               document
              .getElementById("products")
              ?.scrollIntoView({
              behavior: "smooth",
                });
              }}
              className="rounded-2xl border border-[#D6C6A5]/30 bg-white/5 px-8 py-5 text-lg font-bold text-[#E6D6B5] backdrop-blur-xl transition duration-300 hover:bg-white/10"
              >
              了解更多
            </button>
          </div>
        </div>
      </section>

      <section id="products" className="relative mx-auto max-w-7xl snap-start px-6 py-28 before:absolute before:left-0 before:top-0 before:h-40 before:w-full before:bg-gradient-to-b before:from-[#D6C6A5]/5 before:to-transparent before:content-['']">
        <div className="mb-20 text-center">
          <div className="mb-6 inline-flex rounded-xl border border-[#D6C6A5]/20 bg-[#D6C6A5]/10 px-5 py-2 text-sm font-bold text-[#D6C6A5] backdrop-blur-xl">
            產品定位
          </div>

          <h2 className="mb-8 text-5xl font-black leading-tight md:text-7xl">
            智慧照護床：沉浸式健康管理系統
          </h2>

          <p className="mx-auto max-w-5xl text-xl leading-relaxed text-[#D9E1E8]/75 md:text-2xl">
            真茂智慧照護床整合生理感測、數據分析與復能科技，打造新世代智慧照護方案。
          </p>
        </div>

        <section className="relative overflow-hidden rounded-[40px] border border-white/10 bg-[#1E2A38]/90">

  <img
    src={products[currentSlide].image}
    alt={products[currentSlide].title}
    className="h-[520px] md:h-[620px] w-full object-cover transition duration-700"
  />

  <div className="absolute inset-0 bg-gradient-to-t from-[#09111F]/90 via-[#09111F]/20 to-transparent" />

  <div className="absolute inset-0 flex flex-col items-center justify-center px-10 text-center">

    <div className="mb-4 text-sm tracking-[0.3em] text-[#D6C6A5]">
      {products[currentSlide].subtitle}
    </div>

    <h2 className="mb-4 text-4xl font-black md:text-6xl">
      {products[currentSlide].title}
    </h2>

    <p className="mb-10 max-w-3xl text-lg leading-relaxed text-[#D9E1E8]/80 md:text-2xl">
      {products[currentSlide].desc}
    </p>

    <div className="flex gap-5">

  <button
      onClick={() => {
        document
          .getElementById("contact")
          ?.scrollIntoView({
            behavior: "smooth",
          });
      }}
      className="rounded-2xl bg-[#D6C6A5] px-8 py-4 font-bold text-[#1A2330] transition hover:scale-105"
    >
      立即體驗
  </button>

      <button
          onClick={() => {
            document
              .getElementById("equipments")
              ?.scrollIntoView({
                behavior: "smooth",
              });
          }}
          className="rounded-2xl border border-white/20 bg-white/10 px-8 py-4 font-bold backdrop-blur-xl transition hover:bg-white/20"
        >
          了解更多
      </button>
    </div>
  </div>

  {/* 左右按鈕 */}

  <button
    onClick={() =>
      setCurrentSlide((prev) =>
        prev === 0 ? products.length - 1 : prev - 1
      )
    }
    className="absolute left-8 top-1/2 z-20 -translate-y-1/2 rounded-full border border-white/20 bg-black/20 p-5 backdrop-blur-xl transition hover:scale-110 hover:bg-black/40"
  >
    ←
  </button>

  <button
    onClick={() =>
      setCurrentSlide((prev) =>
        prev === products.length - 1 ? 0 : prev + 1
      )
    }
    className="absolute right-8 top-1/2 z-20 -translate-y-1/2 rounded-full border border-white/20 bg-black/20 p-5 backdrop-blur-xl transition hover:scale-110 hover:bg-black/40"
  >
    →
  </button>

  {/* 圓點 */}

  <div className="absolute bottom-8 left-1/2 flex -translate-x-1/2 gap-3">
    {products.map((_, index) => (
      <button
        key={index}
        onClick={() => setCurrentSlide(index)}
        className={`h-3 w-3 rounded-full transition ${
          currentSlide === index
            ? "bg-[#D6C6A5] scale-125"
            : "bg-white/30"
        }`}
      />
    ))}
  </div>
</section>
      </section>

      <section id="smartbed" className="relative mx-auto max-w-7xl snap-start px-6 py-28 before:absolute before:left-0 before:top-0 before:h-40 before:w-full before:bg-gradient-to-b before:from-[#A8C3B0]/5 before:to-transparent before:content-['']">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <div className="mb-6 inline-flex rounded-xl border border-[#D6C6A5]/20 bg-[#D6C6A5]/10 px-5 py-2 text-sm font-bold text-[#D6C6A5] backdrop-blur-xl">
              智慧照護病床
            </div>

            <h2 className="mb-6 text-4xl font-black leading-[1.15] tracking-tight md:text-5xl">
              AI 智慧病床核心功能
            </h2>

            <p className="mb-10 text-xl leading-relaxed text-[#D9E1E8]/75">
              智慧照護床結合感測技術、AI 數據分析與照護流程整合，提供全天候健康安全監測。
            </p>

            <div className="grid gap-4 sm:grid-cols-2">
              {smartBedFeatures.map((item, index) => (
                <div
                  key={index}
                  onMouseEnter={() => {
                    const preview = document.getElementById("feature-preview");
                    if (preview) {
                      preview.src = item.image;
                    }
                  }}
                  className="group cursor-pointer rounded-3xl border border-white/10 bg-[#243140]/85 p-6 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-[#D6C6A5]/30 hover:bg-[#2C3A4D]/90 hover:shadow-[0_0_25px_rgba(214,198,165,0.18)]"
                >
                  <div className="text-xl font-bold text-[#D6C6A5] transition duration-300 group-hover:text-[#F3E7CA]">
                    {item.title}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="overflow-hidden rounded-[28px] border border-white/10 bg-[#243140]/85 backdrop-blur-xl">
            <img
              id="feature-preview"
              src="/images/Material.png"
              alt="智慧病床"
              className="h-[520px] w-full object-contain p-8 transition duration-500"
            />
          </div>
        </div>
      </section>

      <section id="dashboard" className="relative mx-auto max-w-7xl snap-start px-5 py-20 before:absolute before:left-0 before:top-0 before:h-40 before:w-full before:bg-gradient-to-b before:from-[#D6C6A5]/5 before:to-transparent before:content-['']">
        <div className="rounded-[40px] border border-white/10 bg-[#243140]/85 p-10 backdrop-blur-xl md:p-16">
          <div className="mb-16 text-center">
            <h2 className="text-5xl font-black md:text-7xl">
              AI 健康監測平台
            </h2>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {effectCards.map((card, index) => (
              <div
                key={index}
                className="rounded-[36px] border border-white/10 bg-[#314152]/85 p-10 transition duration-500 hover:-translate-y-3 hover:border-[#D6C6A5]/30 hover:shadow-[0_0_35px_rgba(214,198,165,0.15)]"
              >
                <div className="mb-6 text-7xl font-black text-[#D6C6A5]">
                  {card.value}
                </div>

                <h3 className="mb-4 text-3xl font-bold text-white">
                  {card.title}
                </h3>

                <p className="text-lg leading-relaxed text-[#D9E1E8]/75">
                  {card.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
  id="equipments"
  className="relative mx-auto max-w-7xl snap-start px-6 py-28"
>
  <div className="mb-20 text-center">
    <div className="mb-6 inline-flex rounded-xl border border-[#D6C6A5]/20 bg-[#D6C6A5]/10 px-5 py-2 text-sm font-bold text-[#D6C6A5] backdrop-blur-xl">
      智慧醫療配備
    </div>

    <h2 className="text-5xl font-black md:text-7xl">
      智慧健康量測設備
    </h2>
  </div>

  <div className="grid gap-8 md:grid-cols-3 lg:grid-cols-6">
    {equipments.map((item, index) => (
      <div
        key={index}
        className="group overflow-hidden rounded-[28px] border border-white/10 bg-[#243140]/85 backdrop-blur-xl transition duration-500 hover:-translate-y-3 hover:border-[#D6C6A5]/30 hover:shadow-[0_0_35px_rgba(214,198,165,0.18)]"
      >
        <div className="overflow-hidden">
          <img
            src={item.image}
            alt={item.title}
            className="h-[260px] w-full object-cover transition duration-700 group-hover:scale-105"
          />
        </div>

        <div className="p-6">
          <h3 className="mb-3 text-2xl font-bold text-white">
            {item.title}
          </h3>

          <p className="leading-relaxed text-[#D9E1E8]/70">
            {item.desc}
          </p>
        </div>
      </div>
    ))}
  </div>
</section>

      <section id="cases" className="relative mx-auto max-w-7xl snap-start px-6 py-28 before:absolute before:left-0 before:top-0 before:h-40 before:w-full before:bg-gradient-to-b before:from-[#A8C3B0]/5 before:to-transparent before:content-['']">
        <div className="mb-20 text-center">
          <div className="mb-6 inline-flex rounded-xl border border-[#D6C6A5]/20 bg-[#D6C6A5]/10 px-5 py-2 text-sm font-bold text-[#D6C6A5] backdrop-blur-xl">
            APPLICATION SCENARIOS
          </div>

          <h2 className="text-5xl font-black md:text-7xl">
              智慧照護應用場域
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {hospitals.map((hospital, index) => (
            <div
              key={index}
              className="rounded-3xl border border-white/10 bg-[#243140]/85 p-10 text-center text-2xl font-bold text-white backdrop-blur-xl transition duration-300 hover:-translate-y-2 hover:border-[#D6C6A5]/30"
            >
              {hospital}
            </div>
          ))}
        </div>
      </section>

      <footer
        id="contact"
        className="border-t border-white/10 bg-[#1B2431]/90 px-6 py-16 backdrop-blur-xl"
      >

        <div className="mx-auto flex max-w-7xl flex-col gap-10 md:flex-row md:items-center md:justify-between">

          {/* 左側聯絡資訊 */}
          <div>

            <h2 className="mb-4 text-3xl font-black tracking-[0.18em] text-[#D6C6A5]">
              聯絡方式
            </h2>

            <p className="mb-4 text-xl font-semibold text-white">
              真茂科技股份有限公司 Netown Corporation
            </p>

            <div className="space-y-3 text-lg leading-relaxed text-[#D9E1E8]/75">

              <p>
                地址：臺北市中山區濱江街12號
              </p>

              <p>
                電話：(02) 2599-1228
              </p>

              <p>
                傳真：(02) 2599-4539
              </p>

              <p>
                官方網站：
                <a
                  href="https://netown.tw/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ml-2 text-[#D6C6A5] transition hover:text-[#F3E7CA]"
                >
                  netown.tw
                </a>
              </p>

              <p>
                LINE：
                <a
                  href="https://line.me/R/ti/p/@lyc9271c"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ml-2 text-[#D6C6A5] transition hover:text-[#F3E7CA]"
                >
                  @lyc9271c
                </a>
              </p>

            </div>

          </div>

          {/* 右側品牌介紹 */}
          <div className="max-w-xl rounded-[32px] border border-[#D6C6A5]/10 bg-[#243140]/85 p-8 backdrop-blur-xl">

            <p className="mb-4 text-sm tracking-[0.18em] text-[#D6C6A5]">
              SMART HEALTHCARE EXPERIENCE
            </p>

            <p className="text-lg leading-relaxed text-[#E5E7EB]/85">
              真茂科技致力於打造兼具科技感與溫度的智慧照護體驗，
              結合 AI、健康數據與智慧復能科技，
              提供更安全、更有效率的高齡照護解決方案。
            </p>

            {/* LOGO Hover QR */}
            <div className="mt-8 flex items-center gap-5">

              <div className="group relative h-28 w-28 cursor-pointer">

                {/* LOGO */}
                <img
                  src="/images/logo2.png"
                  alt="Netown Logo"
                  className="absolute inset-0 h-full w-full rounded-2xl border border-white/10 bg-white object-contain p-3 shadow-lg transition duration-500 group-hover:scale-105 group-hover:opacity-0"
                />

                {/* QR CODE */}
                <img
                  src="/images/qr1.png"
                  alt="LINE QR Code"
                  className="absolute inset-0 h-full w-full rounded-2xl border border-white/10 bg-white object-contain p-2 shadow-lg opacity-0 transition duration-500 group-hover:scale-105 group-hover:opacity-100"
                />

              </div>

              <div>

                <p className="mb-2 text-sm tracking-[0.12em] text-[#D6C6A5]">
                  LINE 官方帳號
                </p>

              </div>

            </div>

          </div>

        </div>

      </footer>

      <button
        onClick={scrollToTop}
        className="fixed bottom-8 right-8 z-50 flex h-16 w-16 animate-pulse items-center justify-center rounded-full border border-[#D6C6A5]/40 bg-[#243140]/90 text-3xl text-[#D6C6A5] shadow-[0_0_30px_rgba(214,198,165,0.25)] backdrop-blur-xl transition duration-500 hover:-translate-y-2 hover:scale-110 hover:bg-[#2C3A4D] hover:shadow-[0_0_50px_rgba(214,198,165,0.4)]"
      >
        ↑
      </button>
    </div>
  );
}

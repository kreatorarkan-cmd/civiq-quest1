
import { useEffect, useState } from "react";
import type { User } from "firebase/auth";

import {
  LayoutDashboard,
  BookOpen,
  Gamepad2,
  Trophy,
  History,
  
  Search,
  Bell,
  ArrowUpRight,
  GraduationCap,
  Clock3,
  LogOut,
} from "lucide-react";

import {
  signInWithGoogle,
  subscribeToAuth,
  logout,
} from "./auth";

const games = [
  {
    number: "01",
    title: "Pancasila dan Ideologi Negara",
    category: "FILSAFAT & IDEOLOGI",
    description:
      "Memahami nilai dasar, kedudukan, dan penerapan Pancasila dalam kehidupan berbangsa.",
    difficulty: "DASAR",
    duration: "10 MENIT",
    color: "#e9eee7",
  },
  {
    number: "02",
    title: "Konstitusi dan UUD 1945",
    category: "HUKUM & KONSTITUSI",
    description:
      "Mempelajari sistem ketatanegaraan dan prinsip konstitusional Indonesia.",
    difficulty: "MENENGAH",
    duration: "15 MENIT",
    color: "#ecebe5",
  },
  {
    number: "03",
    title: "Demokrasi Indonesia",
    category: "POLITIK & DEMOKRASI",
    description:
      "Mengeksplorasi prinsip demokrasi, partisipasi warga, dan kehidupan politik.",
    difficulty: "LANJUTAN",
    duration: "20 MENIT",
    color: "#e9eceb",
  },
];

const navigation = [
  { label: "Overview", icon: LayoutDashboard },
  { label: "Jelajahi Game", icon: Gamepad2 },
  { label: "Materi Belajar", icon: BookOpen },
  { label: "Leaderboard", icon: Trophy },
  { label: "Riwayat", icon: History },
];

function App() {
  const [user, setUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [loginLoading, setLoginLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const unsubscribe = subscribeToAuth((currentUser) => {
      setUser(currentUser);
      setAuthLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const handleLogin = async () => {
    try {
      setError("");
      setLoginLoading(true);
      await signInWithGoogle();
    } catch (err) {
      console.error(err);
      setError("Login gagal. Silakan coba kembali.");
    } finally {
      setLoginLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await logout();
    } catch (err) {
      console.error(err);
      setError("Logout gagal. Silakan coba kembali.");
    }
  };

  if (authLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f7f6f2]">
        <div className="text-center">
          <GraduationCap
            size={36}
            className="mx-auto mb-4 text-[#29483d]"
          />
          <p className="font-editorial text-sm text-[#526b5a]">
            Preparing your learning space...
          </p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f7f6f2] px-5 py-12">
        <div className="w-full max-w-md border border-[#e4e3da] bg-[#fbfaf7] p-8 shadow-sm sm:p-12">
          <div className="mb-10 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center bg-[#29483d] text-white">
              <GraduationCap size={29} />
            </div>

            <p className="mt-6 text-[10px] font-bold tracking-[3px] text-[#87917f]">
              LEARNING PLATFORM
            </p>

            <h1 className="mt-4 font-editorial text-3xl text-[#293d35]">
              Civic Quest
            </h1>

            <p className="mt-4 text-sm leading-7 text-[#858a82]">
              Belajar Pendidikan Pancasila dan Kewarganegaraan
              melalui pengalaman yang interaktif dan bermakna.
            </p>
          </div>

          <div className="border-t border-[#e5e4dc] pt-8">
            <p className="mb-5 text-center text-xs text-[#858a82]">
              Masuk untuk memulai perjalanan belajarmu
            </p>

            <button
              onClick={handleLogin}
              disabled={loginLoading}
              className="flex w-full items-center justify-center gap-3 border border-[#dcded5] bg-white px-5 py-4 text-sm font-semibold text-[#39443e] transition hover:bg-[#f0f1eb] disabled:cursor-not-allowed disabled:opacity-60"
            >
              <svg
                width="19"
                height="19"
                viewBox="0 0 48 48"
                aria-hidden="true"
              >
                <path
                  fill="#4285F4"
                  d="M43.6 24.5c0-1.4-.1-2.8-.4-4.1H24v7.8h11a9.4 9.4 0 0 1-4.1 6.2v5.1h6.6c3.9-3.6 6.1-8.8 6.1-15Z"
                />
                <path
                  fill="#34A853"
                  d="M24 44c5.5 0 10.1-1.8 13.5-4.9l-6.6-5.1c-1.8 1.2-4.1 2-6.9 2-5.3 0-9.8-3.6-11.4-8.4H5.8v5.3A20 20 0 0 0 24 44Z"
                />
                <path
                  fill="#FBBC05"
                  d="M12.6 27.6a12 12 0 0 1 0-7.2v-5.3H5.8a20 20 0 0 0 0 17.8l6.8-5.3Z"
                />
                <path
                  fill="#EA4335"
                  d="M24 12c3 0 5.7 1 7.8 3.1l5.8-5.8C34.1 6 29.5 4 24 4A20 20 0 0 0 5.8 15.1l6.8 5.3C14.2 15.6 18.7 12 24 12Z"
                />
              </svg>

              {loginLoading ? "Menghubungkan..." : "Continue with Google"}
            </button>

            {error && (
              <p className="mt-4 text-center text-xs text-red-600">
                {error}
              </p>
            )}
          </div>

          <p className="mt-10 text-center text-[9px] tracking-[1.5px] text-[#a1a69d]">
            CIVIC QUEST © 2026
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f7f6f2] text-[#263330]">
      <aside className="fixed left-0 top-0 z-20 hidden h-screen w-[250px] border-r border-[#e5e4dc] bg-[#fbfaf7] lg:flex lg:flex-col">
        <div className="border-b border-[#e5e4dc] px-7 py-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center bg-[#233b35] text-white">
              <GraduationCap size={22} />
            </div>
            <div>
              <p className="font-editorial text-lg font-bold tracking-tight">
                Civic Quest
              </p>
              <p className="mt-1 text-[9px] font-bold tracking-[2px] text-[#87918a]">
                LEARNING PLATFORM
              </p>
            </div>
          </div>
        </div>

        <div className="px-5 pt-9">
          <p className="mb-4 px-3 text-[10px] font-bold tracking-[2px] text-[#9a9d94]">
            WORKSPACE
          </p>

          <nav className="space-y-1">
            {navigation.map((item, index) => (
              <button
                key={item.label}
                className={`flex w-full items-center gap-3 px-3 py-3 text-left text-[13px] transition ${
                  index === 0
                    ? "border-l-[3px] border-[#345c4d] bg-[#edf0e9] font-bold text-[#294b3e]"
                    : "text-[#777f78] hover:bg-[#f0efe9]"
                }`}
              >
                <item.icon size={17} strokeWidth={1.7} />
                {item.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="mt-auto border-t border-[#e5e4dc] p-6">
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 text-sm text-[#777f78] transition hover:text-red-700"
          >
            <LogOut size={17} />
            Keluar
          </button>

          <div className="mt-7 border-l-2 border-[#a1aa91] pl-4">
            <p className="font-editorial text-sm italic text-[#59675c]">
              "Knowledge is the foundation of character."
            </p>
            <p className="mt-2 text-[9px] tracking-widest text-[#a1a69d]">
              CIVIC QUEST
            </p>
          </div>
        </div>
      </aside>

      <main className="lg:ml-[250px]">
        <header className="flex h-[76px] items-center justify-between border-b border-[#e5e4dc] bg-[#fbfaf7] px-5 md:px-10">
          <div>
            <p className="text-[10px] font-semibold tracking-[2px] text-[#92978e]">
              STUDENT PORTAL
            </p>
            <p className="mt-1 text-xs text-[#69756d]">
              Welcome to Civic Quest
            </p>
          </div>

          <div className="flex items-center gap-5">
            <button className="hidden text-[#747e75] sm:block">
              <Search size={18} />
            </button>

            <button className="relative text-[#747e75]">
              <Bell size={18} />
            </button>

            <div className="flex items-center gap-3 border-l border-[#e5e4dc] pl-5">
              {user.photoURL ? (
                <img
                  src={user.photoURL}
                  alt="Foto profil"
                  className="h-9 w-9 rounded-full object-cover"
                />
              ) : (
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#e6e9df] font-numeric text-sm font-bold text-[#3b5848]">
                  {user.displayName?.charAt(0) || "S"}
                </div>
              )}

              <div className="hidden sm:block">
                <p className="text-xs font-bold">
                  {user.displayName || "Student"}
                </p>
                <p className="mt-1 text-[10px] text-[#93998f]">
                  {user.email}
                </p>
              </div>
            </div>
          </div>
        </header>

        <div className="mx-auto max-w-[1450px] px-5 py-9 md:px-10 md:py-12">
          <section className="grid gap-10 border-b border-[#deded5] pb-12 xl:grid-cols-[1.5fr_0.7fr]">
            <div>
              <p className="text-[10px] font-bold tracking-[3px] text-[#758675]">
                YOUR LEARNING JOURNEY
              </p>

              <h1 className="mt-6 max-w-2xl font-editorial text-4xl leading-[1.35] tracking-tight text-[#263c34] md:text-5xl">
                Knowledge shapes
                <br />
                <span className="italic text-[#84927c]">
                  the future.
                </span>
              </h1>

              <p className="mt-6 max-w-lg text-sm leading-7 text-[#7c827b]">
                Selamat datang di Civic Quest, {user.displayName || "Student"}.
                Kembangkan wawasan kewarganegaraan melalui pengalaman
                belajar yang interaktif, terarah, dan bermakna.
              </p>

              <button className="mt-8 inline-flex items-center gap-4 bg-[#29483d] px-6 py-3.5 text-xs font-bold tracking-wide text-white transition hover:bg-[#3b5d4f]">
                EXPLORE LEARNING
                <ArrowUpRight size={16} />
              </button>
            </div>

            <div className="flex flex-col justify-between border-l border-[#deded5] pl-0 xl:pl-10">
              <div>
                <p className="text-[10px] font-bold tracking-[2px] text-[#92978e]">
                  YOUR CURRENT PROGRESS
                </p>

                <div className="mt-8 flex items-end gap-3">
                  <span className="font-numeric text-6xl font-semibold tracking-tight text-[#29483d]">
                    05
                  </span>
                  <span className="mb-2 text-xs text-[#81877f]">
                    CURRENT LEVEL
                  </span>
                </div>

                <div className="mt-6 h-[3px] bg-[#e5e5dc]">
                  <div className="h-full w-[68%] bg-[#708c72]" />
                </div>

                <div className="mt-3 flex justify-between text-[10px] text-[#90958c]">
                  <span>1,250 XP EARNED</span>
                  <span>68%</span>
                </div>
              </div>

              <div className="mt-10 grid grid-cols-2 gap-5 border-t border-[#deded5] pt-6">
                <div>
                  <p className="font-numeric text-2xl font-semibold">
                    12
                  </p>
                  <p className="mt-1 text-[10px] tracking-wide text-[#92978e]">
                    COMPLETED
                  </p>
                </div>
                <div>
                  <p className="font-numeric text-2xl font-semibold">
                    07
                  </p>
                  <p className="mt-1 text-[10px] tracking-wide text-[#92978e]">
                    DAY STREAK
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section className="py-12">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-[10px] font-bold tracking-[2px] text-[#87917f]">
                  CURATED FOR YOU
                </p>
                <h2 className="mt-3 font-editorial text-2xl text-[#293d35]">
                  Featured Learning
                </h2>
              </div>

              <button className="flex items-center gap-2 text-xs font-semibold text-[#63786b]">
                View all courses
                <ArrowUpRight size={15} />
              </button>
            </div>

            <div className="mt-8 grid gap-5 xl:grid-cols-3">
              {games.map((game) => (
                <article
                  key={game.number}
                  className="group border border-[#e4e3da] bg-[#fbfaf7] transition hover:border-[#9ba997]"
                >
                  <div
                    className="flex h-36 items-center justify-between px-7"
                    style={{ backgroundColor: game.color }}
                  >
                    <span className="font-numeric text-5xl font-semibold text-[#607467]/25">
                      {game.number}
                    </span>
                    <span className="font-editorial text-3xl italic text-[#516a59]">
                      CQ.
                    </span>
                  </div>

                  <div className="p-6">
                    <p className="text-[9px] font-bold tracking-[2px] text-[#87927f]">
                      {game.category}
                    </p>

                    <h3 className="mt-4 min-h-[55px] font-editorial text-lg leading-7 text-[#293d35]">
                      {game.title}
                    </h3>

                    <p className="mt-3 min-h-[65px] text-xs leading-6 text-[#858a82]">
                      {game.description}
                    </p>

                    <div className="mt-5 flex items-center justify-between border-t border-[#e8e7df] pt-5">
                      <div>
                        <p className="text-[9px] font-bold tracking-wider text-[#8d9389]">
                          {game.difficulty}
                        </p>

                        <p className="mt-2 flex items-center gap-1 text-[10px] text-[#8d9389]">
                          <Clock3 size={12} />
                          {game.duration}
                        </p>
                      </div>

                      <button className="flex h-10 w-10 items-center justify-center border border-[#dcded5] text-[#526b5a] transition group-hover:bg-[#29483d] group-hover:text-white">
                        <ArrowUpRight size={18} />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="grid gap-8 border-t border-[#deded5] py-10 md:grid-cols-2">
            <div>
              <p className="text-[10px] font-bold tracking-[2px] text-[#87917f]">
                LEARNING OBJECTIVE
              </p>

              <h2 className="mt-3 font-editorial text-xl text-[#293d35]">
                Consistency builds excellence.
              </h2>

              <p className="mt-3 max-w-md text-xs leading-6 text-[#858a82]">
                Selesaikan target belajar mingguanmu untuk membangun
                pemahaman yang lebih baik mengenai Pendidikan Pancasila
                dan Kewarganegaraan.
              </p>
            </div>

            <div className="border-l border-[#deded5] pl-0 md:pl-8">
              <div className="flex justify-between text-xs">
                <span className="font-semibold">
                  Weekly achievement
                </span>
                <span className="font-numeric font-bold text-[#526b5a]">
                  70%
                </span>
              </div>

              <div className="mt-5 h-[4px] bg-[#e5e5dc]">
                <div className="h-full w-[70%] bg-[#708c72]" />
              </div>

              <p className="mt-4 text-[10px] text-[#92978e]">
                7 OF 10 LEARNING ACTIVITIES COMPLETED
              </p>
            </div>
          </section>

          <footer className="flex flex-wrap justify-between gap-3 border-t border-[#deded5] py-7 text-[9px] font-semibold tracking-[1.5px] text-[#9a9e94]">
            <span>CIVIC QUEST © 2026</span>
            <span>LEARN WITH PURPOSE. GROW WITH VALUES.</span>
          </footer>
        </div>
      </main>
    </div>
  );
}

export default App;

import React, { useState, useEffect, useCallback } from 'react';
import {
  BookOpen,
  Bookmark,
  BookmarkCheck,
  Moon,
  Sun,
  LogOut,
  ChevronRight,
  ChevronLeft,
  Star,
  Users,
  Plus,
  Trash2,
  Edit3,
  ArrowLeft,
  Sparkles,
  Eye,
  Heart,
  BookMarked,
  Loader,
  Feather,
  LayoutDashboard,
} from 'lucide-react';

const DARK = {
  bg: '#0C0A14',
  surface: '#131020',
  surface2: '#1C1830',
  border: '#2A2440',
  primary: '#C46880',
  accent: '#C8A96A',
  text: '#EDE8E3',
  textMuted: '#8A8294',
  textFaint: '#433D55',
  overlay: 'rgba(12,10,20,0.88)',
  cardShadow: '0 8px 32px rgba(0,0,0,0.4)',
};
const LIGHT = {
  bg: '#FBF7F2',
  surface: '#FFFFFF',
  surface2: '#F3EDE6',
  border: '#E4D8CE',
  primary: '#8B2252',
  accent: '#B8860B',
  text: '#1C1420',
  textMuted: '#6B5F72',
  textFaint: '#C0B4C8',
  overlay: 'rgba(251,247,242,0.92)',
  cardShadow: '0 4px 24px rgba(139,34,82,0.1)',
};

// localStorage helper
const store = {
  get: (k) => {
    try {
      return localStorage.getItem(k);
    } catch {
      return null;
    }
  },
  set: (k, v) => {
    try {
      localStorage.setItem(k, v);
    } catch {}
  },
  del: (k) => {
    try {
      localStorage.removeItem(k);
    } catch {}
  },
};

const INIT_NOVELS = [
  {
    id: 'by-your-side',
    title: 'By Your Side',
    originalTitle: 'อยู่ข้างๆเธอ',
    author: 'Ma-Bung',
    translator: 'Rose Translations',
    c1: '#6B1E42',
    c2: '#B05070',
    c3: '#E8A0B8',
    synopsis:
      'Zhaojun, một sinh viên đại học thông minh và bí ẩn, làm sideline girl để trang trải cuộc sống — cô chỉ nhận khách nữ. Cuộc sống cô tưởng chừng đã ổn định cho đến khi cô gặp Namneung, một giảng viên đại học tao nhã lớn hơn cô mười tuổi. Một mối tình không ai ngờ tới, giữa hai thế giới tưởng chừng chẳng thể chạm đến nhau.',
    genre: ['GL', 'Romance', 'Drama', 'Thái Lan'],
    status: 'Đang dịch',
    totalChapters: 45,
    followers: 1247,
    rating: 4.8,
    updatedAt: '2026-05-10',
    published: true,
  },
];

const INIT_CHAPTERS = [
  {
    id: 'ch1',
    novelId: 'by-your-side',
    number: 1,
    title: 'Chương 1: Rose',
    publishedAt: '2026-04-01',
    published: true,
    content: `Mùi nước hoa vừa xịt lên còn vương nhẹ trong không khí. Zhaojun đứng trước gương, nghiêng đầu nhìn lại lần cuối.

Không phải để kiểm tra xem mình có đẹp không. Cô biết mình đẹp. Mà để kiểm tra xem Rose đã sẵn sàng chưa.

Đó là hai người khác nhau — Zhaojun và Rose. Một người đi học, mặc áo phông rộng thùng thình, cặp tóc luộm thuộm cho xong. Người kia mặc đầm ôm, son đỏ, mắt kẻ liner sắc, và biết chính xác phải nhìn vào đâu để khiến người đối diện quên mất mình đang muốn nói gì.

Cô khóa cửa phòng, bước ra hành lang. Naptang đang ngồi học ở bàn chung, liếc nhìn cô một cái rồi lại cúi xuống vở.

"Đi làm?"

"Ừ."

"Về sớm."

Không phán xét, không hỏi thêm. Đó là điều Zhaojun thích nhất ở Naptang.

. . . . .

Khách hôm nay tên Dream.

Không phải tên thật — trên trang web hoa, ai cũng dùng tên giả, kể cả cô. Nhưng Dream đã đặt lịch với Rose ba lần trong hai tháng qua, và mỗi lần đều chọn cùng một quán cà phê, cùng một góc khuất, cùng đặt một ly trà sữa không đường cho cô trước khi cô đến.

Zhaojun thấy người phụ nữ ấy từ cửa vào. Dream — hay Risa, tên cô ấy tự giới thiệu lần đầu — ngồi thẳng lưng, mặc áo blazer xanh navy, tóc búi gọn.

Zhaojun bật rose mode.

Không phải thứ gì to tát. Chỉ là cô thả lỏng vai xuống một chút, để bước chân nhẹ hơn, để khóe miệng cong lên vừa đủ. Không gượng. Không diễn. Chỉ là chuyển sang một tần số khác.

"Chị đến sớm thế." Cô kéo ghế ngồi xuống đối diện.

Risa nhìn lên, ánh mắt dịu lại ngay lập tức. "Em đến đúng giờ. Chị đến sớm hơn vì muốn nhìn em bước vào."

Zhaojun mỉm cười. Không phải kiểu mỉm cười vì câu nói hay. Mà vì Risa luôn thẳng thắn đến mức buồn cười.

Cô nhấc ly trà lên, nhấp một ngụm. "Chị vẫn nhớ em không thích ngọt."

"Chị nhớ tất cả những gì liên quan đến em." Risa nói, giọng bình thản như đang báo cáo một sự thật hiển nhiên.`,
  },
  {
    id: 'ch2',
    novelId: 'by-your-side',
    number: 2,
    title: 'Chương 2: Namneung',
    publishedAt: '2026-04-08',
    published: true,
    content: `Namneung không có thói quen đến quán cà phê một mình vào buổi tối.

Cô có thói quen làm việc đến tám giờ, về nhà, pha trà, đọc sách. Lịch trình ổn định đến mức đôi khi cô tự hỏi mình đang sống hay chỉ đang thực hiện một chuỗi động tác quen thuộc.

Nhưng tối nay Sugus gọi điện, giọng nghe có vẻ cần được nghe ai đó lắng nghe, và Namneung không có lý do gì để từ chối em.

"P'Neung đang ở đâu?" Sugus hỏi qua điện thoại.

"Sắp ra khỏi văn phòng."

"Ghé The Ordinary không? Gus đang ở đây."

. . . . .

Quán không đông như cô tưởng.

Sugus đang ngồi ở bàn giữa, tóc xõa, đang nhâm nhi cái gì đó màu hồng có nhiều đá. Nhìn thấy chị bước vào, cô bé vẫy tay nhiệt tình đến mức người ở bàn bên liếc qua.

"P'Neung!"

Namneung ngồi xuống, đặt túi lên ghế trống bên cạnh. "Có chuyện gì vậy?"

"Không có chuyện gì. Chỉ muốn gặp chị thôi."

Namneung nhìn em một lúc. Sugus có cái kiểu — khi có chuyện thật sự thì lại nói là không có gì, khi không có gì thì lại kéo lê chuyện ra đến tận khuya.

"Gọi gì đi." Cô đẩy menu qua. "Chị trả."`,
  },
  {
    id: 'ch3',
    novelId: 'by-your-side',
    number: 3,
    title: 'Chương 3: Lần đầu gặp mặt',
    publishedAt: '2026-04-15',
    published: true,
    content: `Zhaojun không có thói quen để ý đến người xung quanh khi đang làm việc.

Đó là một trong những nguyên tắc cơ bản của rose mode: tập trung hoàn toàn vào người đang ngồi trước mặt.

Nhưng có gì đó ở bàn bên khiến Zhaojun liếc qua một lần.

Một người phụ nữ. Tóc đen, dài, buông xuống vai. Đang ngồi thẳng lưng như thể cái ghế cà phê là ghế họp. Mặc áo sơ mi trắng, gài cúc đến tận cổ, nhưng không trông cứng nhắc.

Người phụ nữ không nhìn lại. Đang lắng nghe cô gái trẻ hơn ngồi đối diện nói gì đó rất hăng say.

Zhaojun nhìn đi.

"Em đang nghĩ gì vậy?" Risa hỏi.

"Nghĩ xem chị muốn kể chuyện gì hôm nay." Zhaojun nhấc mắt lên, mỉm cười.

Risa cũng cười — kiểu cười của người biết mình vừa bị lái chủ đề nhưng không phiền.

Zhaojun không trả lời. Chỉ giữ nụ cười ở đúng góc độ cần thiết.

Nhưng trong đầu cô vẫn còn hình ảnh người phụ nữ kia — ngồi thẳng, lắng nghe, không nhìn xung quanh.`,
  },
];

function Cover({ novel, size = 160 }) {
  return (
    <div
      style={{
        width: size,
        height: size * 1.45,
        borderRadius: 8,
        overflow: 'hidden',
        background: `linear-gradient(155deg,${novel.c1},${novel.c2} 50%,${novel.c3})`,
        flexShrink: 0,
        position: 'relative',
        boxShadow: '0 8px 24px rgba(0,0,0,0.35)',
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 12,
          background: 'rgba(0,0,0,0.15)',
        }}
      >
        <div style={{ fontSize: size > 100 ? 28 : 18, marginBottom: 6 }}>
          🌸
        </div>
        <div
          style={{
            color: '#fff',
            fontFamily: 'Georgia,serif',
            fontSize: size > 100 ? 12 : 9,
            fontWeight: 700,
            textAlign: 'center',
            lineHeight: 1.3,
            textShadow: '0 1px 4px rgba(0,0,0,0.5)',
          }}
        >
          {novel.title}
        </div>
        <div
          style={{
            color: 'rgba(255,255,255,0.7)',
            fontSize: size > 100 ? 9 : 7,
            marginTop: 4,
          }}
        >
          {novel.author}
        </div>
      </div>
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          bottom: 0,
          width: 4,
          background: 'rgba(0,0,0,0.25)',
        }}
      />
    </div>
  );
}

export default function App() {
  const [dark, setDark] = useState(true);
  const [page, setPage] = useState('home');
  const [novelId, setNovelId] = useState(null);
  const [chapId, setChapId] = useState(null);
  const [user, setUser] = useState(null);
  const [novels, setNovels] = useState(() => {
    try {
      const s = store.get('nov');
      return s ? JSON.parse(s) : INIT_NOVELS;
    } catch {
      return INIT_NOVELS;
    }
  });
  const [chapters, setChapters] = useState(() => {
    try {
      const s = store.get('chp');
      return s ? JSON.parse(s) : INIT_CHAPTERS;
    } catch {
      return INIT_CHAPTERS;
    }
  });
  const [bookmarks, setBookmarks] = useState(() => {
    try {
      const s = store.get('bm');
      return s ? JSON.parse(s) : {};
    } catch {
      return {};
    }
  });
  const [notif, setNotif] = useState(null);
  const [showLogin, setShowLogin] = useState(false);
  const T = dark ? DARK : LIGHT;

  useEffect(() => {
    try {
      const s = store.get('dark');
      if (s !== null) setDark(s === 'true');
    } catch {}
  }, []);
  useEffect(() => {
    const s = store.get('usr');
    if (s) {
      try {
        setUser(JSON.parse(s));
      } catch {}
    }
  }, []);
  useEffect(() => {
    store.set('dark', String(dark));
  }, [dark]);
  useEffect(() => {
    store.set('bm', JSON.stringify(bookmarks));
  }, [bookmarks]);
  useEffect(() => {
    store.set('nov', JSON.stringify(novels));
  }, [novels]);
  useEffect(() => {
    store.set('chp', JSON.stringify(chapters));
  }, [chapters]);

  const toast = useCallback((msg, type = 'ok') => {
    setNotif({ msg, type });
    setTimeout(() => setNotif(null), 2800);
  }, []);
  const go = useCallback((p, nid = null, cid = null) => {
    setPage(p);
    if (nid) setNovelId(nid);
    if (cid) setChapId(cid);
    window.scrollTo(0, 0);
  }, []);
  const login = (email, pass, name) => {
    const u = {
      name: name || email.split('@')[0],
      email,
      isAdmin: email.toLowerCase().includes('admin'),
    };
    setUser(u);
    store.set('usr', JSON.stringify(u));
    setShowLogin(false);
    toast(`Chào ${u.name}! ${u.isAdmin ? '👑' : '🌸'}`);
  };
  const logout = () => {
    setUser(null);
    store.del('usr');
    toast('Đã đăng xuất');
    if (page === 'dash') go('home');
  };
  const toggleBm = (nid, cid) => {
    const k = `${nid}-${cid}`;
    setBookmarks((p) => {
      const n = { ...p };
      if (n[k]) {
        delete n[k];
        toast('Đã xóa bookmark');
      } else {
        n[k] = true;
        toast('Đã lưu ✓');
      }
      return n;
    });
  };

  const cNovel = novels.find((n) => n.id === novelId);
  const cChap = chapters.find((c) => c.id === chapId);
  const nChaps = chapters
    .filter((c) => c.novelId === novelId && c.published)
    .sort((a, b) => a.number - b.number);

  return (
    <div
      style={{
        background: T.bg,
        color: T.text,
        minHeight: '100vh',
        fontFamily: 'system-ui,-apple-system,sans-serif',
      }}
    >
      <style>{`*{box-sizing:border-box;margin:0;padding:0} ::-webkit-scrollbar{width:4px} ::-webkit-scrollbar-thumb{background:${T.border};border-radius:2px} .card:hover{transform:translateY(-4px)!important;box-shadow:0 16px 40px rgba(0,0,0,0.3)!important} .crow:hover{background:${T.surface2}!important} button{cursor:pointer;transition:all 0.15s} button:active{opacity:0.8} input,textarea,select{outline:none} input:focus,textarea:focus,select:focus{border-color:${T.primary}!important} @keyframes slideIn{from{opacity:0;transform:translateX(16px)}to{opacity:1;transform:translateX(0)}} @keyframes fadeUp{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}} @keyframes spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}`}</style>

      {notif && (
        <div
          style={{
            position: 'fixed',
            top: 68,
            right: 16,
            zIndex: 9999,
            background: notif.type === 'err' ? '#8B3333' : T.primary,
            color: '#fff',
            padding: '10px 18px',
            borderRadius: 10,
            boxShadow: '0 8px 24px rgba(0,0,0,0.3)',
            fontSize: 13,
            fontWeight: 600,
            animation: 'slideIn 0.3s ease',
          }}
        >
          {notif.msg}
        </div>
      )}

      {/* NAV */}
      <nav
        style={{
          background: T.surface,
          borderBottom: `1px solid ${T.border}`,
          position: 'sticky',
          top: 0,
          zIndex: 100,
        }}
      >
        <div
          style={{
            maxWidth: 1000,
            margin: '0 auto',
            padding: '0 16px',
            height: 56,
            display: 'flex',
            alignItems: 'center',
            gap: 10,
          }}
        >
          <div
            onClick={() => go('home')}
            style={{
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              flexShrink: 0,
            }}
          >
            <div
              style={{
                width: 32,
                height: 32,
                borderRadius: 8,
                background: `linear-gradient(135deg,${T.primary},${T.accent})`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 15,
              }}
            >
              🌸
            </div>
            <span
              style={{
                fontFamily: 'Georgia,serif',
                fontSize: 17,
                fontWeight: 700,
                color: T.text,
              }}
            >
              Hoa Văn
            </span>
          </div>
          <div style={{ flex: 1, display: 'flex', gap: 2 }}>
            {[
              ['home', 'Trang chủ'],
              ['bm', 'Bookmark'],
            ].map(([id, lb]) => (
              <button
                key={id}
                onClick={() => go(id)}
                style={{
                  background: page === id ? `${T.primary}20` : 'transparent',
                  border: 'none',
                  padding: '6px 12px',
                  borderRadius: 8,
                  color: page === id ? T.primary : T.textMuted,
                  fontSize: 13,
                  fontWeight: 500,
                }}
              >
                {lb}
              </button>
            ))}
            {user?.isAdmin && (
              <button
                onClick={() => go('dash')}
                style={{
                  background:
                    page === 'dash' ? `${T.primary}20` : 'transparent',
                  border: 'none',
                  padding: '6px 12px',
                  borderRadius: 8,
                  color: page === 'dash' ? T.primary : T.textMuted,
                  fontSize: 13,
                  fontWeight: 500,
                }}
              >
                Dashboard
              </button>
            )}
          </div>
          <button
            onClick={() => setDark(!dark)}
            style={{
              background: T.surface2,
              border: `1px solid ${T.border}`,
              borderRadius: 8,
              width: 34,
              height: 34,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: T.textMuted,
            }}
          >
            {dark ? <Sun size={15} /> : <Moon size={15} />}
          </button>
          {user ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <div
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: '50%',
                  background: `linear-gradient(135deg,${T.primary},${T.accent})`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#fff',
                  fontSize: 13,
                  fontWeight: 700,
                }}
              >
                {user.name[0].toUpperCase()}
              </div>
              <button
                onClick={logout}
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: T.textMuted,
                  padding: 6,
                  display: 'flex',
                }}
              >
                <LogOut size={14} />
              </button>
            </div>
          ) : (
            <button
              onClick={() => setShowLogin(true)}
              style={{
                background: T.primary,
                border: 'none',
                borderRadius: 8,
                color: '#fff',
                padding: '7px 14px',
                fontSize: 13,
                fontWeight: 600,
              }}
            >
              Đăng nhập
            </button>
          )}
        </div>
      </nav>

      <div style={{ maxWidth: 1000, margin: '0 auto', padding: '0 16px' }}>
        {/* HOME */}
        {page === 'home' && (
          <div style={{ animation: 'fadeUp 0.4s ease' }}>
            <div
              style={{
                margin: '28px 0 32px',
                background: `linear-gradient(135deg,${T.surface},${T.surface2})`,
                border: `1px solid ${T.border}`,
                borderRadius: 18,
                padding: '36px 28px',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  right: -30,
                  top: -30,
                  width: 200,
                  height: 200,
                  borderRadius: '50%',
                  background: `radial-gradient(circle,${T.primary}15 0%,transparent 70%)`,
                }}
              />
              <div style={{ position: 'relative' }}>
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6,
                    background: `${T.primary}18`,
                    borderRadius: 20,
                    padding: '4px 12px',
                    marginBottom: 14,
                  }}
                >
                  <Feather size={12} color={T.primary} />
                  <span
                    style={{
                      color: T.primary,
                      fontSize: 11,
                      fontWeight: 700,
                      letterSpacing: 0.5,
                    }}
                  >
                    TRUYỆN DỊCH GL • THÁI LAN
                  </span>
                </div>
                <h1
                  style={{
                    fontFamily: 'Georgia,serif',
                    fontSize: 34,
                    fontWeight: 700,
                    color: T.text,
                    lineHeight: 1.2,
                    marginBottom: 10,
                  }}
                >
                  Hoa Văn
                  <br />
                  <span style={{ color: T.primary }}>Translation</span>
                </h1>
                <p
                  style={{
                    color: T.textMuted,
                    fontSize: 14,
                    lineHeight: 1.7,
                    maxWidth: 420,
                    marginBottom: 22,
                  }}
                >
                  Nơi tập hợp các bản dịch truyện GL chất lượng cao từ tiếng
                  Thái và tiếng Trung sang tiếng Việt.
                </p>
                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                  {[
                    {
                      v: novels.filter((n) => n.published).length,
                      l: 'Bộ truyện',
                    },
                    {
                      v: chapters.filter((c) => c.published).length,
                      l: 'Chương đã dịch',
                    },
                    { v: '1.2K+', l: 'Người đọc' },
                  ].map((s) => (
                    <div
                      key={s.l}
                      style={{
                        background: T.surface,
                        border: `1px solid ${T.border}`,
                        borderRadius: 12,
                        padding: '10px 16px',
                        textAlign: 'center',
                      }}
                    >
                      <div
                        style={{
                          color: T.primary,
                          fontFamily: 'Georgia,serif',
                          fontSize: 20,
                          fontWeight: 700,
                        }}
                      >
                        {s.v}
                      </div>
                      <div
                        style={{
                          color: T.textMuted,
                          fontSize: 11,
                          marginTop: 2,
                        }}
                      >
                        {s.l}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <h2
              style={{
                fontFamily: 'Georgia,serif',
                fontSize: 20,
                fontWeight: 700,
                color: T.text,
                marginBottom: 18,
              }}
            >
              Đang dịch
            </h2>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill,minmax(300px,1fr))',
                gap: 16,
                paddingBottom: 48,
              }}
            >
              {novels
                .filter((n) => n.published)
                .map((novel) => {
                  const nc = chapters.filter(
                    (c) => c.novelId === novel.id && c.published
                  );
                  return (
                    <div
                      key={novel.id}
                      className="card"
                      onClick={() => go('novel', novel.id)}
                      style={{
                        background: T.surface,
                        border: `1px solid ${T.border}`,
                        borderRadius: 14,
                        padding: 18,
                        cursor: 'pointer',
                        display: 'flex',
                        gap: 16,
                        transition: 'all 0.25s ease',
                        boxShadow: T.cardShadow,
                      }}
                    >
                      <Cover novel={novel} size={88} />
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div
                          style={{
                            display: 'flex',
                            gap: 4,
                            flexWrap: 'wrap',
                            marginBottom: 7,
                          }}
                        >
                          {novel.genre.map((g) => (
                            <span
                              key={g}
                              style={{
                                background: `${T.primary}18`,
                                color: T.primary,
                                fontSize: 10,
                                fontWeight: 700,
                                padding: '2px 7px',
                                borderRadius: 10,
                              }}
                            >
                              {g}
                            </span>
                          ))}
                        </div>
                        <div
                          style={{
                            fontFamily: 'Georgia,serif',
                            fontSize: 15,
                            fontWeight: 700,
                            color: T.text,
                            marginBottom: 3,
                          }}
                        >
                          {novel.title}
                        </div>
                        <div
                          style={{
                            color: T.textMuted,
                            fontSize: 11,
                            marginBottom: 7,
                          }}
                        >
                          by {novel.author}
                        </div>
                        <div
                          style={{
                            color: T.textMuted,
                            fontSize: 12,
                            lineHeight: 1.6,
                            overflow: 'hidden',
                            display: '-webkit-box',
                            WebkitLineClamp: 3,
                            WebkitBoxOrient: 'vertical',
                          }}
                        >
                          {novel.synopsis}
                        </div>
                        <div
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 10,
                            marginTop: 10,
                          }}
                        >
                          <span
                            style={{
                              color: T.textMuted,
                              fontSize: 11,
                              display: 'flex',
                              alignItems: 'center',
                              gap: 3,
                            }}
                          >
                            <BookOpen size={11} /> {nc.length} chương
                          </span>
                          <span
                            style={{
                              color: T.accent,
                              fontSize: 11,
                              display: 'flex',
                              alignItems: 'center',
                              gap: 3,
                            }}
                          >
                            <Star size={11} fill={T.accent} /> {novel.rating}
                          </span>
                          <span
                            style={{
                              marginLeft: 'auto',
                              background: T.primary,
                              color: '#fff',
                              fontSize: 10,
                              fontWeight: 700,
                              padding: '3px 9px',
                              borderRadius: 10,
                            }}
                          >
                            {novel.status}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
            </div>
          </div>
        )}

        {/* NOVEL */}
        {page === 'novel' && cNovel && (
          <div style={{ animation: 'fadeUp 0.4s ease', paddingBottom: 48 }}>
            <button
              onClick={() => go('home')}
              style={{
                background: 'transparent',
                border: 'none',
                color: T.textMuted,
                display: 'flex',
                alignItems: 'center',
                gap: 6,
                fontSize: 13,
                padding: '18px 0',
              }}
            >
              <ArrowLeft size={15} /> Trang chủ
            </button>
            <div
              style={{
                background: T.surface,
                border: `1px solid ${T.border}`,
                borderRadius: 18,
                padding: 24,
                marginBottom: 20,
                display: 'flex',
                gap: 24,
                flexWrap: 'wrap',
              }}
            >
              <Cover novel={cNovel} size={140} />
              <div style={{ flex: 1, minWidth: 200 }}>
                <div
                  style={{
                    display: 'flex',
                    gap: 5,
                    flexWrap: 'wrap',
                    marginBottom: 10,
                  }}
                >
                  {cNovel.genre.map((g) => (
                    <span
                      key={g}
                      style={{
                        background: `${T.primary}20`,
                        color: T.primary,
                        fontSize: 11,
                        fontWeight: 700,
                        padding: '3px 10px',
                        borderRadius: 12,
                      }}
                    >
                      {g}
                    </span>
                  ))}
                </div>
                <h1
                  style={{
                    fontFamily: 'Georgia,serif',
                    fontSize: 24,
                    fontWeight: 700,
                    color: T.text,
                    marginBottom: 3,
                  }}
                >
                  {cNovel.title}
                </h1>
                <p
                  style={{ color: T.textMuted, fontSize: 11, marginBottom: 3 }}
                >
                  {cNovel.originalTitle}
                </p>
                <p
                  style={{ color: T.textMuted, fontSize: 13, marginBottom: 14 }}
                >
                  Tác giả:{' '}
                  <span style={{ color: T.text }}>{cNovel.author}</span> · Dịch:{' '}
                  <span style={{ color: T.text }}>{cNovel.translator}</span>
                </p>
                <p
                  style={{
                    color: T.textMuted,
                    fontSize: 14,
                    lineHeight: 1.75,
                    maxWidth: 520,
                    marginBottom: 18,
                  }}
                >
                  {cNovel.synopsis}
                </p>
                <div
                  style={{
                    display: 'flex',
                    gap: 12,
                    flexWrap: 'wrap',
                    marginBottom: 18,
                  }}
                >
                  {[
                    {
                      i: BookOpen,
                      v: `${nChaps.length}/${cNovel.totalChapters} chương`,
                    },
                    { i: Star, v: `${cNovel.rating}/5`, c: T.accent },
                    {
                      i: Users,
                      v: `${cNovel.followers.toLocaleString()} theo dõi`,
                    },
                  ].map((x, i) => (
                    <span
                      key={i}
                      style={{
                        color: x.c || T.textMuted,
                        fontSize: 12,
                        display: 'flex',
                        alignItems: 'center',
                        gap: 4,
                      }}
                    >
                      <x.i size={13} /> {x.v}
                    </span>
                  ))}
                </div>
                {nChaps.length > 0 && (
                  <button
                    onClick={() => go('chap', cNovel.id, nChaps[0].id)}
                    style={{
                      background: T.primary,
                      border: 'none',
                      borderRadius: 10,
                      color: '#fff',
                      padding: '10px 20px',
                      fontSize: 13,
                      fontWeight: 600,
                      display: 'flex',
                      alignItems: 'center',
                      gap: 7,
                    }}
                  >
                    <BookOpen size={14} /> Đọc từ đầu
                  </button>
                )}
              </div>
            </div>
            <div
              style={{
                background: T.surface,
                border: `1px solid ${T.border}`,
                borderRadius: 18,
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  padding: '16px 20px',
                  borderBottom: `1px solid ${T.border}`,
                }}
              >
                <h2
                  style={{
                    fontFamily: 'Georgia,serif',
                    fontSize: 17,
                    fontWeight: 700,
                    color: T.text,
                  }}
                >
                  Danh sách chương ({nChaps.length})
                </h2>
              </div>
              {nChaps.length === 0 ? (
                <div
                  style={{
                    padding: 32,
                    textAlign: 'center',
                    color: T.textMuted,
                    fontSize: 14,
                  }}
                >
                  Chưa có chương nào.
                </div>
              ) : (
                nChaps.map((ch, i) => (
                  <div
                    key={ch.id}
                    className="crow"
                    onClick={() => go('chap', cNovel.id, ch.id)}
                    style={{
                      padding: '13px 20px',
                      borderBottom:
                        i < nChaps.length - 1
                          ? `1px solid ${T.border}`
                          : 'none',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 12,
                      transition: 'background 0.15s',
                    }}
                  >
                    <span
                      style={{
                        width: 28,
                        height: 28,
                        borderRadius: 7,
                        background: `${T.primary}18`,
                        color: T.primary,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: 11,
                        fontWeight: 700,
                        flexShrink: 0,
                      }}
                    >
                      {ch.number}
                    </span>
                    <div style={{ flex: 1 }}>
                      <div
                        style={{ color: T.text, fontSize: 14, fontWeight: 500 }}
                      >
                        {ch.title}
                      </div>
                      <div
                        style={{
                          color: T.textMuted,
                          fontSize: 11,
                          marginTop: 1,
                        }}
                      >
                        {ch.publishedAt}
                      </div>
                    </div>
                    <ChevronRight size={14} color={T.textFaint} />
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* CHAPTER */}
        {page === 'chap' &&
          cChap &&
          cNovel &&
          (() => {
            const idx = nChaps.findIndex((c) => c.id === cChap.id);
            const prev = nChaps[idx - 1];
            const next = nChaps[idx + 1];
            const isBm = bookmarks[`${cNovel.id}-${cChap.id}`];
            const paras = cChap.content.split('\n\n').filter((p) => p.trim());
            return (
              <div
                style={{
                  maxWidth: 660,
                  margin: '0 auto',
                  animation: 'fadeUp 0.4s ease',
                  paddingBottom: 60,
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '14px 0 20px',
                  }}
                >
                  <button
                    onClick={() => go('novel', cNovel.id)}
                    style={{
                      background: 'transparent',
                      border: 'none',
                      color: T.textMuted,
                      display: 'flex',
                      alignItems: 'center',
                      gap: 6,
                      fontSize: 13,
                    }}
                  >
                    <ArrowLeft size={15} /> {cNovel.title}
                  </button>
                  <button
                    onClick={() => toggleBm(cNovel.id, cChap.id)}
                    style={{
                      background: isBm ? `${T.primary}20` : T.surface,
                      border: `1px solid ${isBm ? T.primary : T.border}`,
                      borderRadius: 8,
                      color: isBm ? T.primary : T.textMuted,
                      padding: '7px 10px',
                      display: 'flex',
                      alignItems: 'center',
                    }}
                  >
                    {isBm ? (
                      <BookmarkCheck size={15} />
                    ) : (
                      <Bookmark size={15} />
                    )}
                  </button>
                </div>
                <div style={{ textAlign: 'center', marginBottom: 32 }}>
                  <div
                    style={{
                      color: T.primary,
                      fontSize: 11,
                      fontWeight: 700,
                      letterSpacing: 2,
                      textTransform: 'uppercase',
                      marginBottom: 8,
                    }}
                  >
                    {cNovel.title}
                  </div>
                  <h1
                    style={{
                      fontFamily: 'Georgia,serif',
                      fontSize: 24,
                      fontWeight: 700,
                      color: T.text,
                      lineHeight: 1.3,
                      marginBottom: 12,
                    }}
                  >
                    {cChap.title}
                  </h1>
                  <div
                    style={{
                      width: 36,
                      height: 2,
                      background: `linear-gradient(90deg,transparent,${T.primary},transparent)`,
                      margin: '0 auto',
                      borderRadius: 2,
                    }}
                  />
                </div>
                <div style={{ fontSize: 16, lineHeight: 1.95, color: T.text }}>
                  {paras.map((p, i) => {
                    if (p.trim() === '. . . . .')
                      return (
                        <div
                          key={i}
                          style={{
                            textAlign: 'center',
                            color: T.textMuted,
                            margin: '26px 0',
                            letterSpacing: 8,
                            fontSize: 13,
                          }}
                        >
                          · · · · ·
                        </div>
                      );
                    return (
                      <p
                        key={i}
                        style={{
                          marginBottom: '1.4em',
                          fontFamily: 'Georgia,serif',
                          textIndent:
                            p.startsWith('"') || p.startsWith('\u201c')
                              ? '0'
                              : '1.5em',
                        }}
                      >
                        {p}
                      </p>
                    );
                  })}
                </div>
                <div
                  style={{
                    display: 'flex',
                    gap: 10,
                    marginTop: 40,
                    paddingTop: 20,
                    borderTop: `1px solid ${T.border}`,
                  }}
                >
                  {prev ? (
                    <button
                      onClick={() => go('chap', cNovel.id, prev.id)}
                      style={{
                        flex: 1,
                        background: T.surface,
                        border: `1px solid ${T.border}`,
                        borderRadius: 12,
                        color: T.text,
                        padding: '12px 14px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 8,
                        fontSize: 13,
                      }}
                    >
                      <ChevronLeft size={15} color={T.primary} />
                      <div style={{ textAlign: 'left' }}>
                        <div style={{ color: T.textMuted, fontSize: 10 }}>
                          Trước
                        </div>
                        <div style={{ fontWeight: 500 }}>{prev.title}</div>
                      </div>
                    </button>
                  ) : (
                    <div style={{ flex: 1 }} />
                  )}
                  {next ? (
                    <button
                      onClick={() => go('chap', cNovel.id, next.id)}
                      style={{
                        flex: 1,
                        background: T.surface,
                        border: `1px solid ${T.border}`,
                        borderRadius: 12,
                        color: T.text,
                        padding: '12px 14px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'flex-end',
                        gap: 8,
                        fontSize: 13,
                      }}
                    >
                      <div style={{ textAlign: 'right' }}>
                        <div style={{ color: T.textMuted, fontSize: 10 }}>
                          Tiếp
                        </div>
                        <div style={{ fontWeight: 500 }}>{next.title}</div>
                      </div>
                      <ChevronRight size={15} color={T.primary} />
                    </button>
                  ) : (
                    <div
                      style={{
                        flex: 1,
                        background: T.surface,
                        border: `1px solid ${T.border}`,
                        borderRadius: 12,
                        padding: '12px 14px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'flex-end',
                        gap: 6,
                        color: T.textMuted,
                        fontSize: 13,
                      }}
                    >
                      <Heart size={13} color={T.primary} fill={T.primary} /> Hết
                      chương
                    </div>
                  )}
                </div>
              </div>
            );
          })()}

        {/* BOOKMARKS */}
        {page === 'bm' && (
          <div style={{ paddingBottom: 48, animation: 'fadeUp 0.4s ease' }}>
            <h1
              style={{
                fontFamily: 'Georgia,serif',
                fontSize: 24,
                fontWeight: 700,
                color: T.text,
                margin: '28px 0 20px',
              }}
            >
              Bookmark của bạn
            </h1>
            {(() => {
              const bms = Object.keys(bookmarks)
                .filter((k) => bookmarks[k])
                .map((k) => {
                  const [nid, ...rest] = k.split('-');
                  const cid = rest.join('-');
                  const ch = chapters.find(
                    (c) => c.id === cid && c.novelId === nid
                  );
                  const nv = novels.find((n) => n.id === nid);
                  return ch && nv ? { ch, nv, k } : null;
                })
                .filter(Boolean);
              return bms.length === 0 ? (
                <div
                  style={{
                    background: T.surface,
                    border: `1px solid ${T.border}`,
                    borderRadius: 18,
                    padding: 48,
                    textAlign: 'center',
                  }}
                >
                  <BookMarked
                    size={36}
                    color={T.textFaint}
                    style={{ margin: '0 auto 12px' }}
                  />
                  <p style={{ color: T.textMuted, fontSize: 14 }}>
                    Bạn chưa lưu chương nào.
                  </p>
                </div>
              ) : (
                <div
                  style={{ display: 'flex', flexDirection: 'column', gap: 10 }}
                >
                  {bms.map(({ ch, nv, k }) => (
                    <div
                      key={k}
                      style={{
                        background: T.surface,
                        border: `1px solid ${T.border}`,
                        borderRadius: 13,
                        padding: '13px 16px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 12,
                      }}
                    >
                      <Cover novel={nv} size={46} />
                      <div style={{ flex: 1 }}>
                        <div
                          style={{
                            color: T.textMuted,
                            fontSize: 11,
                            marginBottom: 2,
                          }}
                        >
                          {nv.title}
                        </div>
                        <div
                          style={{
                            color: T.text,
                            fontSize: 14,
                            fontWeight: 500,
                          }}
                        >
                          {ch.title}
                        </div>
                      </div>
                      <div style={{ display: 'flex', gap: 7 }}>
                        <button
                          onClick={() => go('chap', nv.id, ch.id)}
                          style={{
                            background: T.primary,
                            border: 'none',
                            borderRadius: 8,
                            color: '#fff',
                            padding: '7px 13px',
                            fontSize: 12,
                            fontWeight: 600,
                          }}
                        >
                          Đọc
                        </button>
                        <button
                          onClick={() => toggleBm(nv.id, ch.id)}
                          style={{
                            background: T.surface2,
                            border: `1px solid ${T.border}`,
                            borderRadius: 8,
                            color: T.textMuted,
                            padding: '7px 9px',
                            display: 'flex',
                          }}
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              );
            })()}
          </div>
        )}

        {/* DASHBOARD */}
        {page === 'dash' && user?.isAdmin && (
          <Dashboard
            T={T}
            novels={novels}
            setNovels={setNovels}
            chapters={chapters}
            setChapters={setChapters}
            toast={toast}
            go={go}
          />
        )}
      </div>

      {showLogin && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: T.overlay,
            zIndex: 500,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 20,
          }}
          onClick={() => setShowLogin(false)}
        >
          <LoginForm
            T={T}
            onLogin={login}
            onClose={() => setShowLogin(false)}
          />
        </div>
      )}
    </div>
  );
}

function LoginForm({ T, onLogin }) {
  const [email, setEmail] = useState('');
  const [pass, setPass] = useState('');
  const [name, setName] = useState('');
  const [isReg, setIsReg] = useState(false);
  const inp = {
    width: '100%',
    background: T.surface2,
    border: `1px solid ${T.border}`,
    borderRadius: 10,
    color: T.text,
    padding: '11px 14px',
    fontSize: 14,
    fontFamily: 'inherit',
  };
  return (
    <div
      style={{
        background: T.surface,
        border: `1px solid ${T.border}`,
        borderRadius: 20,
        padding: 28,
        width: '100%',
        maxWidth: 340,
        boxShadow: '0 24px 64px rgba(0,0,0,0.4)',
      }}
      onClick={(e) => e.stopPropagation()}
    >
      <div style={{ textAlign: 'center', marginBottom: 22 }}>
        <div style={{ fontSize: 28, marginBottom: 7 }}>🌸</div>
        <h2
          style={{
            fontFamily: 'Georgia,serif',
            fontSize: 20,
            fontWeight: 700,
            color: T.text,
          }}
        >
          {isReg ? 'Tạo tài khoản' : 'Đăng nhập'}
        </h2>
        <p style={{ color: T.textMuted, fontSize: 12, marginTop: 4 }}>
          Email có "admin" → vào được Dashboard
        </p>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {isReg && (
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={inp}
            placeholder="Tên hiển thị"
          />
        )}
        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={inp}
          placeholder="Email"
          type="email"
        />
        <input
          value={pass}
          onChange={(e) => setPass(e.target.value)}
          style={inp}
          placeholder="Mật khẩu"
          type="password"
        />
        <button
          onClick={() => onLogin(email, pass, name)}
          style={{
            background: T.primary,
            border: 'none',
            borderRadius: 10,
            color: '#fff',
            padding: 12,
            fontSize: 14,
            fontWeight: 700,
            marginTop: 4,
          }}
        >
          {isReg ? 'Đăng ký' : 'Đăng nhập'}
        </button>
      </div>
      <p
        style={{
          textAlign: 'center',
          marginTop: 14,
          color: T.textMuted,
          fontSize: 12,
        }}
      >
        {isReg ? 'Đã có tài khoản? ' : 'Chưa có? '}
        <span
          onClick={() => setIsReg(!isReg)}
          style={{ color: T.primary, cursor: 'pointer', fontWeight: 600 }}
        >
          {isReg ? 'Đăng nhập' : 'Đăng ký'}
        </span>
      </p>
    </div>
  );
}

function Dashboard({ T, novels, setNovels, chapters, setChapters, toast, go }) {
  const [tab, setTab] = useState('chapters');
  const [showNF, setShowNF] = useState(false);
  const [showCF, setShowCF] = useState(false);
  const [editN, setEditN] = useState(null);
  const [editC, setEditC] = useState(null);
  const [nf, setNf] = useState({
    title: '',
    originalTitle: '',
    author: '',
    translator: '',
    synopsis: '',
    totalChapters: '',
    status: 'Đang dịch',
  });
  const [cf, setCf] = useState({
    title: '',
    number: '',
    content: '',
    novelId: novels[0]?.id || '',
  });
  const [aiLoad, setAiLoad] = useState(false);
  const [aiOut, setAiOut] = useState('');
  const inp = {
    width: '100%',
    background: T.surface2,
    border: `1px solid ${T.border}`,
    borderRadius: 8,
    color: T.text,
    padding: '9px 12px',
    fontSize: 13,
    fontFamily: 'inherit',
  };
  const lbl = {
    color: T.textMuted,
    fontSize: 11,
    fontWeight: 700,
    display: 'block',
    marginBottom: 5,
  };

  const saveN = () => {
    if (!nf.title) {
      toast('Nhập tên truyện', 'err');
      return;
    }
    const cols = [
      { c1: '#6B1E42', c2: '#B05070', c3: '#E8A0B8' },
      { c1: '#1E3A6B', c2: '#3A70B0', c3: '#A0B8E8' },
      { c1: '#1E5C2A', c2: '#3A9A50', c3: '#A0D8A8' },
    ];
    const col = cols[novels.length % 3];
    if (editN) {
      setNovels((p) =>
        p.map((n) =>
          n.id === editN.id
            ? {
                ...n,
                ...nf,
                totalChapters: parseInt(nf.totalChapters) || n.totalChapters,
              }
            : n
        )
      );
      toast('Đã cập nhật ✓');
    } else {
      setNovels((p) => [
        ...p,
        {
          id: 'novel-' + Date.now(),
          ...col,
          ...nf,
          totalChapters: parseInt(nf.totalChapters) || 0,
          rating: 5,
          followers: 0,
          updatedAt: new Date().toISOString().slice(0, 10),
          published: true,
        },
      ]);
      toast('Đã thêm truyện ✓');
    }
    setShowNF(false);
    setEditN(null);
    setNf({
      title: '',
      originalTitle: '',
      author: '',
      translator: '',
      synopsis: '',
      totalChapters: '',
      status: 'Đang dịch',
    });
  };
  const saveC = () => {
    if (!cf.title || !cf.content) {
      toast('Điền đủ thông tin', 'err');
      return;
    }
    if (editC) {
      setChapters((p) =>
        p.map((c) =>
          c.id === editC.id
            ? { ...c, ...cf, number: parseInt(cf.number) || c.number }
            : c
        )
      );
      toast('Đã cập nhật ✓');
    } else {
      setChapters((p) => [
        ...p,
        {
          id: 'ch' + Date.now(),
          novelId: cf.novelId,
          ...cf,
          number:
            parseInt(cf.number) ||
            chapters.filter((c) => c.novelId === cf.novelId).length + 1,
          publishedAt: new Date().toISOString().slice(0, 10),
          published: true,
        },
      ]);
      toast('Đã đăng chương ✓');
    }
    setShowCF(false);
    setEditC(null);
    setCf({ title: '', number: '', content: '', novelId: novels[0]?.id || '' });
  };

  const callAI = async (prompt) => {
    setAiLoad(true);
    setAiOut('');
    try {
      const r = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 800,
          messages: [{ role: 'user', content: prompt }],
        }),
      });
      const d = await r.json();
      setAiOut(
        d.content
          ?.filter((b) => b.type === 'text')
          .map((b) => b.text)
          .join('') || 'Không có phản hồi.'
      );
    } catch {
      setAiOut('Lỗi kết nối API.');
    }
    setAiLoad(false);
  };

  return (
    <div style={{ paddingBottom: 60, animation: 'fadeUp 0.4s ease' }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          margin: '28px 0 22px',
        }}
      >
        <div>
          <h1
            style={{
              fontFamily: 'Georgia,serif',
              fontSize: 24,
              fontWeight: 700,
              color: T.text,
            }}
          >
            Dashboard
          </h1>
          <p style={{ color: T.textMuted, fontSize: 12, marginTop: 3 }}>
            Quản lý nội dung truyện dịch
          </p>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          {[
            { v: novels.length, l: 'Truyện', c: T.primary },
            { v: chapters.length, l: 'Chương', c: T.accent },
          ].map((s) => (
            <div
              key={s.l}
              style={{
                background: T.surface,
                border: `1px solid ${T.border}`,
                borderRadius: 12,
                padding: '10px 14px',
                textAlign: 'center',
              }}
            >
              <div style={{ color: s.c, fontSize: 18, fontWeight: 700 }}>
                {s.v}
              </div>
              <div style={{ color: T.textMuted, fontSize: 11 }}>{s.l}</div>
            </div>
          ))}
        </div>
      </div>
      <div
        style={{
          display: 'flex',
          gap: 3,
          background: T.surface,
          border: `1px solid ${T.border}`,
          borderRadius: 12,
          padding: 3,
          marginBottom: 18,
        }}
      >
        {[
          ['chapters', '📖 Chương'],
          ['novels', '📚 Truyện'],
          ['ai', '✨ AI'],
        ].map(([id, lb]) => (
          <button
            key={id}
            onClick={() => setTab(id)}
            style={{
              flex: 1,
              background: tab === id ? T.primary : 'transparent',
              border: 'none',
              borderRadius: 9,
              color: tab === id ? '#fff' : T.textMuted,
              padding: '8px 10px',
              fontSize: 12,
              fontWeight: 600,
              transition: 'all 0.2s',
            }}
          >
            {lb}
          </button>
        ))}
      </div>

      {tab === 'chapters' && (
        <div>
          <div
            style={{
              display: 'flex',
              justifyContent: 'flex-end',
              marginBottom: 12,
            }}
          >
            <button
              onClick={() => {
                setShowCF(true);
                setEditC(null);
                setCf({
                  title: '',
                  number: '',
                  content: '',
                  novelId: novels[0]?.id || '',
                });
              }}
              style={{
                background: T.primary,
                border: 'none',
                borderRadius: 10,
                color: '#fff',
                padding: '9px 16px',
                fontSize: 13,
                fontWeight: 600,
                display: 'flex',
                alignItems: 'center',
                gap: 6,
              }}
            >
              <Plus size={14} /> Thêm chương
            </button>
          </div>
          {showCF && (
            <div
              style={{
                background: T.surface,
                border: `1px solid ${T.border}`,
                borderRadius: 16,
                padding: 20,
                marginBottom: 16,
              }}
            >
              <h3
                style={{
                  fontFamily: 'Georgia,serif',
                  fontSize: 16,
                  color: T.text,
                  marginBottom: 16,
                }}
              >
                {editC ? 'Sửa chương' : 'Thêm chương mới'}
              </h3>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr 1fr',
                  gap: 10,
                  marginBottom: 10,
                }}
              >
                <div>
                  <label style={lbl}>Bộ truyện</label>
                  <select
                    value={cf.novelId}
                    onChange={(e) =>
                      setCf((p) => ({ ...p, novelId: e.target.value }))
                    }
                    style={inp}
                  >
                    {novels.map((n) => (
                      <option key={n.id} value={n.id}>
                        {n.title}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label style={lbl}>Số chương</label>
                  <input
                    value={cf.number}
                    onChange={(e) =>
                      setCf((p) => ({ ...p, number: e.target.value }))
                    }
                    style={inp}
                    type="number"
                  />
                </div>
                <div>
                  <label style={lbl}>Tiêu đề</label>
                  <input
                    value={cf.title}
                    onChange={(e) =>
                      setCf((p) => ({ ...p, title: e.target.value }))
                    }
                    style={inp}
                  />
                </div>
              </div>
              <div>
                <label style={lbl}>Nội dung *</label>
                <textarea
                  value={cf.content}
                  onChange={(e) =>
                    setCf((p) => ({ ...p, content: e.target.value }))
                  }
                  style={{
                    ...inp,
                    minHeight: 240,
                    resize: 'vertical',
                    lineHeight: 1.7,
                  }}
                  placeholder="Paste nội dung dịch vào đây..."
                />
              </div>
              <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
                <button
                  onClick={saveC}
                  style={{
                    background: T.primary,
                    border: 'none',
                    borderRadius: 8,
                    color: '#fff',
                    padding: '9px 18px',
                    fontSize: 13,
                    fontWeight: 600,
                  }}
                >
                  Đăng chương
                </button>
                <button
                  onClick={() => setShowCF(false)}
                  style={{
                    background: T.surface2,
                    border: `1px solid ${T.border}`,
                    borderRadius: 8,
                    color: T.textMuted,
                    padding: '9px 18px',
                    fontSize: 13,
                  }}
                >
                  Hủy
                </button>
              </div>
            </div>
          )}
          {novels.map((novel) => {
            const nc = chapters
              .filter((c) => c.novelId === novel.id)
              .sort((a, b) => a.number - b.number);
            if (!nc.length) return null;
            return (
              <div key={novel.id} style={{ marginBottom: 16 }}>
                <div
                  style={{
                    color: T.primary,
                    fontSize: 12,
                    fontWeight: 700,
                    marginBottom: 7,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 5,
                  }}
                >
                  <div
                    style={{
                      width: 5,
                      height: 5,
                      borderRadius: '50%',
                      background: T.primary,
                    }}
                  />
                  {novel.title}
                </div>
                <div
                  style={{
                    background: T.surface,
                    border: `1px solid ${T.border}`,
                    borderRadius: 12,
                    overflow: 'hidden',
                  }}
                >
                  {nc.map((ch, i) => (
                    <div
                      key={ch.id}
                      style={{
                        padding: '11px 16px',
                        borderBottom:
                          i < nc.length - 1 ? `1px solid ${T.border}` : 'none',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 10,
                      }}
                    >
                      <span
                        style={{
                          color: T.primary,
                          fontSize: 11,
                          fontWeight: 700,
                          width: 22,
                        }}
                      >
                        #{ch.number}
                      </span>
                      <span style={{ flex: 1, color: T.text, fontSize: 13 }}>
                        {ch.title}
                      </span>
                      <span style={{ color: T.textMuted, fontSize: 11 }}>
                        {ch.publishedAt}
                      </span>
                      <button
                        onClick={() => {
                          setEditC(ch);
                          setCf({
                            title: ch.title,
                            number: String(ch.number),
                            content: ch.content,
                            novelId: ch.novelId,
                          });
                          setShowCF(true);
                        }}
                        style={{
                          background: `${T.primary}15`,
                          border: 'none',
                          borderRadius: 6,
                          color: T.primary,
                          padding: '4px 9px',
                          fontSize: 11,
                          display: 'flex',
                          alignItems: 'center',
                          gap: 3,
                        }}
                      >
                        <Edit3 size={11} /> Sửa
                      </button>
                      <button
                        onClick={() => {
                          setChapters((p) => p.filter((c) => c.id !== ch.id));
                          toast('Đã xóa');
                        }}
                        style={{
                          background: 'transparent',
                          border: 'none',
                          color: T.textMuted,
                          padding: '4px 6px',
                          display: 'flex',
                        }}
                      >
                        <Trash2 size={12} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {tab === 'novels' && (
        <div>
          <div
            style={{
              display: 'flex',
              justifyContent: 'flex-end',
              marginBottom: 12,
            }}
          >
            <button
              onClick={() => {
                setShowNF(true);
                setEditN(null);
                setNf({
                  title: '',
                  originalTitle: '',
                  author: '',
                  translator: '',
                  synopsis: '',
                  totalChapters: '',
                  status: 'Đang dịch',
                });
              }}
              style={{
                background: T.primary,
                border: 'none',
                borderRadius: 10,
                color: '#fff',
                padding: '9px 16px',
                fontSize: 13,
                fontWeight: 600,
                display: 'flex',
                alignItems: 'center',
                gap: 6,
              }}
            >
              <Plus size={14} /> Thêm truyện
            </button>
          </div>
          {showNF && (
            <div
              style={{
                background: T.surface,
                border: `1px solid ${T.border}`,
                borderRadius: 16,
                padding: 20,
                marginBottom: 16,
              }}
            >
              <h3
                style={{
                  fontFamily: 'Georgia,serif',
                  fontSize: 16,
                  color: T.text,
                  marginBottom: 16,
                }}
              >
                {editN ? 'Sửa truyện' : 'Thêm bộ truyện'}
              </h3>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: 10,
                }}
              >
                {[
                  { k: 'title', l: 'Tên truyện *' },
                  { k: 'originalTitle', l: 'Tên gốc' },
                  { k: 'author', l: 'Tác giả' },
                  { k: 'translator', l: 'Dịch giả' },
                  { k: 'totalChapters', l: 'Tổng chương' },
                ].map((f) => (
                  <div key={f.k}>
                    <label style={lbl}>{f.l}</label>
                    <input
                      value={nf[f.k]}
                      onChange={(e) =>
                        setNf((p) => ({ ...p, [f.k]: e.target.value }))
                      }
                      style={inp}
                    />
                  </div>
                ))}
                <div>
                  <label style={lbl}>Trạng thái</label>
                  <select
                    value={nf.status}
                    onChange={(e) =>
                      setNf((p) => ({ ...p, status: e.target.value }))
                    }
                    style={inp}
                  >
                    {['Đang dịch', 'Hoàn thành', 'Tạm dừng'].map((o) => (
                      <option key={o}>{o}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div style={{ marginTop: 10 }}>
                <label style={lbl}>Tóm tắt</label>
                <textarea
                  value={nf.synopsis}
                  onChange={(e) =>
                    setNf((p) => ({ ...p, synopsis: e.target.value }))
                  }
                  style={{ ...inp, minHeight: 80, resize: 'vertical' }}
                />
              </div>
              <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
                <button
                  onClick={saveN}
                  style={{
                    background: T.primary,
                    border: 'none',
                    borderRadius: 8,
                    color: '#fff',
                    padding: '9px 18px',
                    fontSize: 13,
                    fontWeight: 600,
                  }}
                >
                  Lưu
                </button>
                <button
                  onClick={() => setShowNF(false)}
                  style={{
                    background: T.surface2,
                    border: `1px solid ${T.border}`,
                    borderRadius: 8,
                    color: T.textMuted,
                    padding: '9px 18px',
                    fontSize: 13,
                  }}
                >
                  Hủy
                </button>
              </div>
            </div>
          )}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {novels.map((novel) => (
              <div
                key={novel.id}
                style={{
                  background: T.surface,
                  border: `1px solid ${T.border}`,
                  borderRadius: 12,
                  padding: '13px 16px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                }}
              >
                <Cover novel={novel} size={50} />
                <div style={{ flex: 1 }}>
                  <div style={{ color: T.text, fontSize: 14, fontWeight: 600 }}>
                    {novel.title}
                  </div>
                  <div style={{ color: T.textMuted, fontSize: 12 }}>
                    {chapters.filter((c) => c.novelId === novel.id).length}{' '}
                    chương · {novel.status}
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 7 }}>
                  <button
                    onClick={() => go('novel', novel.id)}
                    style={{
                      background: T.surface2,
                      border: `1px solid ${T.border}`,
                      borderRadius: 8,
                      color: T.textMuted,
                      padding: '6px 10px',
                      fontSize: 12,
                      display: 'flex',
                      alignItems: 'center',
                      gap: 3,
                    }}
                  >
                    <Eye size={12} /> Xem
                  </button>
                  <button
                    onClick={() => {
                      setEditN(novel);
                      setNf({
                        title: novel.title,
                        originalTitle: novel.originalTitle || '',
                        author: novel.author,
                        translator: novel.translator,
                        synopsis: novel.synopsis,
                        totalChapters: String(novel.totalChapters),
                        status: novel.status,
                      });
                      setShowNF(true);
                    }}
                    style={{
                      background: `${T.primary}15`,
                      border: `1px solid ${T.primary}40`,
                      borderRadius: 8,
                      color: T.primary,
                      padding: '6px 10px',
                      fontSize: 12,
                      display: 'flex',
                      alignItems: 'center',
                      gap: 3,
                    }}
                  >
                    <Edit3 size={12} /> Sửa
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'ai' && (
        <div>
          <div
            style={{
              background: `linear-gradient(135deg,${T.surface},${T.surface2})`,
              border: `1px solid ${T.border}`,
              borderRadius: 16,
              padding: 20,
              marginBottom: 14,
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                marginBottom: 14,
              }}
            >
              <div
                style={{
                  width: 34,
                  height: 34,
                  borderRadius: 10,
                  background: `linear-gradient(135deg,${T.primary},${T.accent})`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Sparkles size={17} color="#fff" />
              </div>
              <div>
                <div
                  style={{
                    color: T.text,
                    fontSize: 14,
                    fontWeight: 700,
                    fontFamily: 'Georgia,serif',
                  }}
                >
                  Claude Sonnet 4.6
                </div>
                <div style={{ color: T.textMuted, fontSize: 12 }}>
                  AI hỗ trợ dịch thuật & nội dung
                </div>
              </div>
            </div>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: 8,
                marginBottom: 12,
              }}
            >
              {[
                {
                  l: 'Tóm tắt chương 1',
                  p: `Tóm tắt ngắn gọn bằng tiếng Việt (3-4 câu):\n\n${
                    chapters[0]?.content?.slice(0, 500) || ''
                  }`,
                },
                {
                  l: 'Gợi ý tiêu đề chương',
                  p: 'Gợi ý 5 tiêu đề chương hay cho cảnh Zhaojun và Namneung gặp lần đầu trong truyện GL Thái Lan.',
                },
                {
                  l: 'Mô tả truyện hấp dẫn',
                  p: 'Viết mô tả cuốn hút cho truyện GL Thái Lan sideline girl Zhaojun yêu giảng viên Namneung. 80 từ, giọng lãng mạn.',
                },
                {
                  l: 'Kiểm tra văn phong',
                  p: `Góp ý ngắn về văn phong đoạn dịch:\n\n${
                    chapters[0]?.content?.slice(0, 400) || ''
                  }`,
                },
              ].map((a) => (
                <button
                  key={a.l}
                  onClick={() => callAI(a.p)}
                  style={{
                    background: T.surface,
                    border: `1px solid ${T.border}`,
                    borderRadius: 10,
                    color: T.text,
                    padding: '10px 12px',
                    fontSize: 12,
                    textAlign: 'left',
                    fontWeight: 500,
                  }}
                >
                  ✦ {a.l}
                </button>
              ))}
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <input
                id="aiq"
                style={{ ...inp, flex: 1 }}
                placeholder="Nhập câu hỏi tùy chỉnh..."
              />
              <button
                onClick={() => {
                  const v = document.getElementById('aiq').value;
                  if (v) callAI(v);
                }}
                style={{
                  background: T.primary,
                  border: 'none',
                  borderRadius: 8,
                  color: '#fff',
                  padding: '9px 14px',
                  fontSize: 13,
                  fontWeight: 600,
                }}
              >
                Gửi
              </button>
            </div>
          </div>
          {(aiLoad || aiOut) && (
            <div
              style={{
                background: T.surface,
                border: `1px solid ${T.border}`,
                borderRadius: 16,
                padding: 20,
              }}
            >
              <div
                style={{
                  color: T.primary,
                  fontSize: 11,
                  fontWeight: 700,
                  marginBottom: 8,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 5,
                }}
              >
                <Sparkles size={12} /> Phản hồi từ Claude Sonnet 4.6
              </div>
              {aiLoad ? (
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    color: T.textMuted,
                    fontSize: 13,
                  }}
                >
                  <Loader
                    size={15}
                    style={{ animation: 'spin 1s linear infinite' }}
                  />{' '}
                  Đang xử lý...
                </div>
              ) : (
                <div
                  style={{
                    color: T.text,
                    fontSize: 14,
                    lineHeight: 1.8,
                    whiteSpace: 'pre-wrap',
                    fontFamily: 'Georgia,serif',
                  }}
                >
                  {aiOut}
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

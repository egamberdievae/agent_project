# SaleTrack — Sotuv Agentlari Platformasi

> Professional React frontend — to'liq ishlaydigan, API-ready

## Tech Stack
| Qatlam | Texnologiya |
|--------|------------|
| UI Framework | React 18 + Vite |
| Styling | Tailwind CSS v3 |
| State | Zustand |
| Routing | React Router v6 |
| Charts | Recharts |
| HTTP | Axios + Interceptors |
| Export | xlsx + jsPDF + file-saver |
| PWA | Service Worker + Manifest |

## Loyiha tuzilmasi

```
src/
├── services/          # API qatlami (axios)
│   ├── api.js         # Base axios instance + interceptors
│   ├── auth.service.js
│   ├── stores.service.js
│   ├── products.service.js
│   ├── agents.service.js
│   ├── debt.service.js
│   └── sales.service.js
├── hooks/             # Custom React hooks
│   ├── useApi.js      # Generic fetch hook
│   ├── useStores.js   # CRUD + mock/real switch
│   ├── useProducts.js
│   ├── useAgents.js
│   └── usePWA.js
├── lib/
│   ├── utils.js       # formatMoney, cn, debounce...
│   └── export.js      # Excel + PDF export
├── store/
│   └── useAppStore.js # Zustand: auth, theme, cart, toast
├── components/ui/
│   ├── Button.jsx     # Variant: default|primary|danger|ghost
│   ├── Badge.jsx      # Variant: red|amber|green|blue|gray
│   ├── Card.jsx       # Card + CardHeader + StatCard
│   ├── Input.jsx      # Input + Select + Textarea
│   ├── Modal.jsx      # Modal + ConfirmModal
│   ├── Toast.jsx      # Global toast notifications
│   ├── Toggle.jsx     # On/off switch
│   ├── Skeleton.jsx   # Loading skeletons
│   ├── Pagination.jsx # Smart pagination
│   ├── SearchBar.jsx  # Search with icon
│   ├── GlobalSearch.jsx # Cmd+K search
│   └── ErrorBoundary.jsx # 404 + error page
├── pages/
│   ├── Login.jsx
│   ├── admin/
│   │   ├── AdminLayout.jsx  # Sidebar + notifications + search
│   │   ├── Dashboard.jsx    # Stats + charts + map
│   │   ├── Stores.jsx       # CRUD + export + pagination
│   │   ├── Catalog.jsx      # CRUD + export + pagination
│   │   ├── Debt.jsx         # SMS modal + export + charts
│   │   ├── Report.jsx       # KPI + Recharts
│   │   ├── Agents.jsx       # CRUD + detail + export
│   │   └── Settings.jsx     # Profile + password + toggles
│   └── agent/
│       ├── AgentLayout.jsx  # Desktop sidebar + mobile bottom nav
│       ├── Home.jsx         # Route + stats + charts
│       ├── Map.jsx          # Yandex Maps + stops
│       ├── Catalog.jsx      # Cart funksiyasi
│       ├── Debt.jsx         # SMS + detail modal
│       ├── Report.jsx       # Charts + log
│       └── NewStore.jsx     # 3-step form + GPS + preview
└── data/
    └── mock.js         # Mock ma'lumotlar
```

## Ishga tushirish

```bash
# 1. O'rnatish
unzip saletrack-react.zip
cd saletrack
npm install

# 2. .env sozlash
cp .env.example .env
# .env ichida VITE_USE_MOCK=true (mock) yoki false (real API)

# 3. Development
npm run dev

# 4. Production build
npm run build
npm run preview
```

## Demo hisoblar
| Login | Parol | Rol | Panel |
|-------|-------|-----|-------|
| admin | admin123 | Admin | /admin |
| agent1 | agent123 | Agent | /agent |
| agent2 | agent456 | Agent | /agent |

## Imkoniyatlar

### Admin panel
- **Dashboard** — real-time statistika, Yandex xarita, Recharts grafiklar
- **Do'konlar** — qidirish, filter, pagination, CRUD modal, detail modal, Excel/PDF export
- **Katalog** — tovar qo'shish/tahrirlash/o'chirish, ombor progress bar
- **Qarzdorlar** — SMS shablon modal, to'landi confirm, bulk SMS, grafik
- **Hisobot** — agent KPI reytingi, yillik grafik
- **Agentlar** — profil detail + haftalik grafik, CRUD
- **Sozlamalar** — parol o'zgartirish (validatsiya), dark/light switch, toggle

### Agent ilovasi (responsive — desktop + mobile)
- **Bosh sahifa** — marshrut progress, statistika
- **Xarita** — Yandex Maps iframe, to'xtashlar paneli
- **Katalog** — savat (Zustand), stock bar
- **Qarzdorlar** — detail modal, SMS modal, to'landi confirm
- **Hisobot** — Recharts bar chart, sotuv logi
- **Do'kon qo'shish** — 3 bosqich forma, GPS, live preview, validatsiya

### Texnik
- **Dark/Light mode** — CSS variables, smooth transition
- **Global Search** — Cmd+K, keyboard navigation (↑↓↵)
- **Toast** — success/error/info/warning
- **Form validation** — real-time error
- **Skeleton loaders** — jadval va card
- **Pagination** — smart ellipsis
- **Error Boundary** — xatolik sahifasi
- **404 page** — yo'naltiruv bilan
- **PWA** — manifest + service worker + offline cache

## Backend ulash

```env
# .env
VITE_API_URL=http://your-backend.com/api
VITE_USE_MOCK=false
```

Mock dan real API ga o'tish uchun har bir hook da `VITE_USE_MOCK=false` qilinsa API service ishlatiladi.

### API endpoints kutilmoqda
- `POST /auth/login` — `{ login, password }` → `{ token, user }`
- `GET /stores` — list
- `POST /stores` — create
- `PUT /stores/:id` — update
- `DELETE /stores/:id` — delete
- `GET /products` — list
- `POST /products` — create
- va boshqalar (`src/services/` da to'liq)

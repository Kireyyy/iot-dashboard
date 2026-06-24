# 🎨 UI/UX Design Guide

## App Color Theme

### Primary Colors
- **Black (Primary):** `#0F0F0F` - Main background
- **Dark Gray:** `#1A1A1A` - Secondary background
- **Card Gray:** `#2A2A2A` - Card backgrounds
- **Orange (Accent):** `#FF8C00` - Highlights & buttons

### Text Colors
- **Primary Text:** `#FFFFFF` - Main text (white)
- **Secondary Text:** `#999999` - Labels & hints
- **Muted Text:** `#666666` - Disabled elements

### Status Colors
- **Success:** `#4CAF50` - Green (active indicator)
- **Warning:** `#FFC107` - Yellow (caution)
- **Error:** `#FF5252` - Red (alerts)

---

## 🔐 Login Page Layout

```
┌─────────────────────────────────┐
│                                 │
│          📊 ICON               │ ← Circular border, orange
│    IoT Dashboard               │
│  Real-time Monitoring          │
│                                 │
│    ┌────────────────────┐      │
│    │ Email              │      │ ← Orange border focus
│    └────────────────────┘      │
│                                 │
│    ┌────────────────────┐      │
│    │ Password           │      │
│    └────────────────────┘      │
│                                 │
│    ┌────────────────────┐      │
│    │  LOGIN BUTTON      │      │ ← Orange background
│    └────────────────────┘      │
│                                 │
│   Don't have account? Sign Up   │ ← Orange link
│                                 │
│  ┌─────────────────────────┐   │
│  │ Demo Credentials        │   │
│  │ Email: test@...         │   │
│  │ Pass: test123           │   │
│  └─────────────────────────┘   │ ← Bordered box
│                                 │
└─────────────────────────────────┘
```

---

## 📊 Monitoring Page Layout

```
┌─────────────────────────────────────────┐
│ Real-time Monitoring    [Logout ▭]      │ ← Header with logout
│ 14:30:45                                │
├─────────────────────────────────────────┤
│  🌡️ Temperature    💧 Humidity           │
│  ┌────────────┐  ┌────────────┐        │
│  │  28.5 °C   │  │  65.2 %    │        │ ← 4 cards in 2x2 grid
│  └────────────┘  └────────────┘        │
│                                         │
│  💨 Gas (MQ2)    📊 Data Points         │
│  ┌────────────┐  ┌────────────┐        │
│  │ 450 ADC    │  │    45      │        │
│  └────────────┘  └────────────┘        │
├─────────────────────────────────────────┤
│ Temperature Trend (Last 10 readings)    │ ← Chart title
│                                         │
│     │                                   │
│     │       ╱╲      ╱╲                 │ ← Orange line chart
│     │      ╱  ╲    ╱  ╲                │
│     │     ╱    ╲  ╱    ╲               │
│     └────┴──────┴─────────┴─────       │
│                                         │
├─────────────────────────────────────────┤
│ Last updated: 14:30:45          ● Live │ ← Status indicator
│                                         │
└─────────────────────────────────────────┘
        ┌─────────────────────────┐
        │  Monitor   │   Logs     │ ← Tab bar at bottom
        └─────────────────────────┘
```

---

## 📋 Data Logs Page Layout

```
┌────────────────────────────────────┐
│ Data Logs                          │
│ 2,547 records found                │ ← Header info
├────────────────────────────────────┤
│ ┌──────────────────┐  [⚙️]         │
│ │ Search by ID...  │              │ ← Search box + filter
│ └──────────────────┘              │
│                                    │
│ ▼ FILTER OPTIONS (if open)        │
│ ┌──────────────────────────────┐  │
│ Filter by Type:                   │
│ [All] [Temp] [Humidity] [Gas]    │ ← Orange on selected
│                                   │
│ Sort by:                          │
│ [Newest] [Oldest] [Temperature]  │
│ └──────────────────────────────┘  │
├────────────────────────────────────┤
│                                    │
│  ID      │ Temp  │ Humidity │ CO2 │
│ ─────────┼───────┼──────────┼─────│ ← Column headers
│ REC001   │ 28.5°C│  65.2%   │450  │ ← Orange text
│ ─────────┴───────┴──────────┴─────│
│ REC002   │ 27.8°C│  66.1%   │445  │
│ ─────────┴───────┴──────────┴─────│
│ REC003   │ 29.2°C│  64.8%   │455  │
│          (scrollable)              │
│                                    │
├────────────────────────────────────┤
│ Avg Temp: 28.5°C │ Avg Hum: 65.3% │ ← Stats
│ Max Temp: 29.8°C │                │
├────────────────────────────────────┤
        ┌──────────────────────┐
        │  Monitor   │  Logs   │ ← Active tab highlighted
        └──────────────────────┘
```

---

## 📱 Component Hierarchy

```
App Root
├── AuthContext Provider
│   ├── Login Screen (unauthenticated)
│   │   ├── Email Input
│   │   ├── Password Input
│   │   ├── Login Button (orange)
│   │   └── Signup Toggle
│   │
│   └── Tab Navigation (authenticated)
│       ├── Monitoring Page
│       │   ├── Header (title + logout)
│       │   ├── Sensor Cards Grid
│       │   │   ├── Temperature Card
│       │   │   ├── Humidity Card
│       │   │   ├── Gas Card
│       │   │   └── Data Points Card
│       │   ├── Chart Container
│       │   │   └── LineChart Component
│       │   └── Last Updated Info
│       │
│       └── Data Logs Page
│           ├── Header
│           ├── Search Bar
│           ├── Filter Panel (collapsible)
│           ├── Data List
│           │   └── Data Rows
│           └── Statistics Footer
```

---

## 🎯 Interactive Elements

### Buttons & Controls

**Login Button:**
```
┌─────────────────────┐
│   LOGIN BUTTON      │ ← Orange bg, white text
└─────────────────────┘
```

**Filter Options:**
```
[All]     [Temp]    [Humidity]    [Gas]
 Orange    Gray       Gray        Gray
(selected state has orange background)
```

**Tab Navigation:**
```
┌──────────────┬──────────────┐
│  Monitor     │  Data Logs   │
│  Orange      │  Gray        │
│  Selected    │  Inactive    │
└──────────────┴──────────────┘
```

---

## 🔄 Animation & Transitions

### Page Transitions:
- Smooth fade-in when loading data
- Slide-up for data appearing
- Rotate spinner while loading

### Chart Updates:
- Smooth curve animation for new data points
- Gradient fade for data visualization

### Button Interactions:
- Ripple effect on touch
- Scale transform on press
- Shadow elevation change

---

## 📐 Spacing & Margins

### Standard Spacing Scale:
- **xs:** 4px
- **sm:** 8px
- **md:** 16px
- **lg:** 20px
- **xl:** 24px
- **2xl:** 40px

### Card Padding: 16px (md)
### Page Padding: 20px (lg)
### Component Gap: 12px

---

## 🎨 Typography

### Font Sizes:
- **Heading 1:** 32px (page titles)
- **Heading 2:** 24px (section titles)
- **Heading 3:** 16px (card titles)
- **Body:** 14px (main content)
- **Small:** 12px (labels & hints)
- **Tiny:** 10px (secondary info)

### Font Weights:
- **Light:** 300 (rarely used)
- **Regular:** 400 (body text)
- **Medium:** 500 (labels)
- **Semi-bold:** 600 (highlights)
- **Bold:** 700 (headings)

---

## 🌐 Responsive Breakpoints

### Mobile (< 480px)
- Single column layouts
- Stacked cards
- Full-width buttons

### Tablet (480px - 768px)
- Two column grids
- Larger cards
- Wider forms

### Desktop (> 768px)
- Three column layouts
- Side panels
- Multi-column tables

---

## ✨ Visual Hierarchy

1. **Most Important:** Orange accents, large text, top position
2. **Important:** White text, medium size, prominent placement
3. **Secondary:** Gray text, small size, subtle positioning
4. **Tertiary:** Dark gray, tiny text, bottom position

---

## 🎓 Design Principles Applied

✅ **Consistency** - Same colors, fonts, spacing throughout
✅ **Contrast** - Orange stands out against black
✅ **Clarity** - Clear labels and instructions
✅ **Hierarchy** - Important info is most prominent
✅ **Accessibility** - Readable text sizes, good contrast
✅ **Simplicity** - Clean layout, minimal clutter
✅ **Responsiveness** - Works on all screen sizes
✅ **Feedback** - Visual indicators for user actions

---

## 🔧 Customization Tips

Want to change colors? Edit `constants/theme.ts`:

```typescript
export const Colors = {
  dark: {
    primary: '#0F0F0F',        // Background
    secondary: '#FF8C00',      // Accent (change this for new color)
    text: '#FFFFFF',           // Text color
    card: '#2A2A2A',          // Card background
    // ... more colors
  },
};
```

---

**Design System Complete!** 🎨

All components follow this design system for a cohesive, professional look.

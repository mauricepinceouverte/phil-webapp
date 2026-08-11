# Phil's Dashboard UI/UX Redesign Plan

Status: Phases 1-3 implemented and verified
Last updated: 2026-08-11

## Product brief

Phil's Dashboard is a private, personal app launcher for apps built over time. The first top-level app is **Quiz**, which contains Manex A, SGS, and future quizzes. The interface should be polished, responsive, subtly playful, accessible, and reusable across future apps.

### Confirmed decisions

- Audience: one private user
- Language: English
- Product structure: dashboard with individual top-level apps
- Initial launcher: one Quiz app card
- Quiz library: Manex A, SGS, and future quizzes
- Visual direction: professional foundation with subtle playful and gamified details
- Themes: Light, Dark, and System, saved in the browser
- Devices: desktop, tablet, and mobile
- Progress: browser-only persistence; no backend for now
- Resume behavior: save the current quiz, chapter, question, and submitted answers
- History: save completed chapters and best scores
- Authentication: retain the current client-side gate; replace with real authentication later
- Content: preserve all current quiz questions, answers, explanations, and wording
- Motion: subtle transitions and result celebrations with reduced-motion support
- Delivery: audit, wireframes, and implementation in sequence, with approval between phases

## Phase 1: UI/UX audit

### Current strengths

- The dashboard/app separation is understandable.
- Quiz content follows a clear chapter, question, and result journey.
- Immediate correction and explanations support learning.
- The codebase is small enough to introduce a cohesive design system cleanly.
- Basic keyboard focus styling and responsive behavior already exist.

### Main issues

1. The home screen is informational rather than a useful app launcher.
2. Similar white cards and typography give most content the same visual weight.
3. Generic copy and limited interface detail make the dashboard feel temporary.
4. Quiz position, answers, completions, and scores disappear between sessions.
5. Navigation lives only in component state, so browser navigation does not represent the journey.
6. Mobile currently stacks the desktop layout instead of providing purpose-built navigation.
7. Quiz progress and chapter states are mostly textual and difficult to scan.
8. There is no complete theme or reusable app-accent system.
9. Accessibility needs stronger semantic progress, status messaging, contrast validation, and reduced-motion support.

### Approved product structure

```text
Phil's Dashboard
├── Home / App Launcher
│   └── Quiz
├── Quiz
│   ├── Quiz Library
│   │   ├── Manex A
│   │   └── SGS
│   ├── Chapter Selection
│   ├── Active Session
│   └── Results
└── Settings
    ├── Theme: Light / Dark / System
    └── Reset local progress
```

### Recommended delivery order

1. Design tokens, themes, and responsive dashboard shell
2. Login and app-launcher home
3. Quiz library and chapter selection
4. Persistent quiz sessions and progress
5. Question and result experiences
6. Accessibility, responsive verification, and automated tests

## Phase 2: responsive wireframes and interaction specification

### Global layout

The dashboard uses one consistent shell for every app. Content can have its own accent color, but navigation, typography, spacing, controls, and feedback patterns remain shared.

#### Desktop, 1024px and wider

```text
┌──────────────────────┬───────────────────────────────────────────────────────┐
│ ◈ Phil's Dashboard   │ Page title                               Theme / User │
│                      ├───────────────────────────────────────────────────────┤
│ ● Home               │                                                       │
│   Quiz               │                    Page content                       │
│                      │                                                       │
│                      │                                                       │
│                      │                                                       │
│                      │                                                       │
│ ⚙ Settings           │                                                       │
│ ⇥ Log out            │                                                       │
└──────────────────────┴───────────────────────────────────────────────────────┘
```

- Sidebar width: approximately 240-264px.
- The active destination has a colored indicator, tinted background, and icon.
- Settings and Log out remain at the bottom.
- Main content has a readable maximum width while allowing grids to expand.
- Page header remains compact; it does not compete with the primary content.

#### Tablet, 768-1023px

- Use a narrow icon-first sidebar or the mobile header depending on available width.
- App grids reduce from multiple columns to one or two columns.
- Quiz questions retain a comfortable reading width.
- Primary actions remain visible without covering answer content.

#### Mobile, below 768px

```text
┌──────────────────────────────────────┐
│ ☰  Phil's Dashboard          ◐       │
├──────────────────────────────────────┤
│ Page title                           │
│                                      │
│ Page content                         │
│                                      │
└──────────────────────────────────────┘
```

- A menu button opens a modal navigation drawer.
- The drawer traps focus, closes with Escape, and restores focus to the menu button.
- Theme switching remains available from the header.
- Cards use the full content width, with at least 16px side gutters.
- Touch targets are at least 44px high and do not rely on hover.

### Screen 1: Login

#### Desktop

```text
┌──────────────────────────────────────────────────────────────────────────────┐
│                                                               Light/System  │
│                                                                              │
│          ┌────────────────────────┐  ┌────────────────────────────┐          │
│          │ Playful brand panel    │  │ Welcome back               │          │
│          │                        │  │ Your personal app space     │          │
│          │ ◈ Phil's Dashboard     │  │                            │          │
│          │ Small abstract motif   │  │ Username                   │          │
│          │                        │  │ [________________________] │          │
│          │ Build. Learn. Explore. │  │ Password              Show │          │
│          │                        │  │ [________________________] │          │
│          │                        │  │ [ Sign in                ] │          │
│          └────────────────────────┘  └────────────────────────────┘          │
└──────────────────────────────────────────────────────────────────────────────┘
```

#### Mobile

- Collapse to one centered card.
- Keep a compact brand mark above the form; remove the large decorative panel.
- Display validation beneath its related field when possible.
- During sign-in, retain button width and show an inline spinner plus “Signing in…” text.

#### Interactions

- Password visibility toggle has an accessible name reflecting its current action.
- Invalid credentials move focus to the error summary while preserving entered username.
- Successful sign-in uses a short fade/slide transition into Home.
- Theme selection is available before authentication and persists afterward.

### Screen 2: Home / App Launcher

#### Desktop

```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Good morning, Phil                                      Light / Dark / System│
│ Your apps and recent activity                                                │
│                                                                              │
│ ┌────────────────────────────────────┐  ┌──────────────────────────────────┐ │
│ │ QUIZ                               │  │ CONTINUE                         │ │
│ │ ◉ Practice and track your learning │  │ Manex A · Chapter 2              │ │
│ │                                    │  │ Question 8 of 20        40%       │ │
│ │ 2 quizzes · n chapters             │  │ ████████────────────              │ │
│ │                       [Open Quiz →] │  │                    [Resume →]     │ │
│ └────────────────────────────────────┘  └──────────────────────────────────┘ │
│                                                                              │
│ Recent progress                                                              │
│ ┌──────────────────────────────────────────────────────────────────────────┐ │
│ │ Completed chapters   Best recent score   Last activity                  │ │
│ │        4                    85%           Manex A · Today                │ │
│ └──────────────────────────────────────────────────────────────────────────┘ │
└──────────────────────────────────────────────────────────────────────────────┘
```

#### Empty and returning states

- New user: app card remains primary; the secondary card explains that progress will appear after starting.
- Active session: show Continue as the most prominent contextual action.
- No active session but history exists: show the latest completed chapter and best recent score.
- Greeting is based on local time and remains concise.

#### Scaling rule

- App cards come from reusable app metadata: identifier, name, description, icon, accent, route, and summary provider.
- With more apps, the launcher becomes a responsive grid without changing the shell.
- Recent activity is global and can later include entries from other apps.

### Screen 3: Quiz library

```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Quiz                                                                         │
│ Choose a quiz or continue your latest session.                               │
│                                                                              │
│ [All] [In progress] [Completed]                              2 quizzes        │
│                                                                              │
│ ┌──────────────────────────────────┐ ┌────────────────────────────────────┐  │
│ │ MANEX A                  42%      │ │ SGS                         0%      │  │
│ │ Training description             │ │ Training description               │  │
│ │ ████████──────────               │ │ ──────────────────                 │  │
│ │ 3/8 chapters · Best 85%           │ │ 0/n chapters · Not started         │  │
│ │                      [Continue →] │ │                         [Start →]   │  │
│ └──────────────────────────────────┘ └────────────────────────────────────┘  │
└──────────────────────────────────────────────────────────────────────────────┘
```

- The initial filters may be hidden until enough quizzes exist; the information architecture reserves space for them.
- Cards use one Quiz-family accent with small variations, not unrelated visual themes.
- The entire card may be clickable, but the primary action remains visually and semantically clear.
- Status labels are text plus color, never color alone.

### Screen 4: Quiz detail and chapter selection

```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ ← Quiz library                                                               │
│                                                                              │
│ Manex A                                                     3/8 completed    │
│ Description                                          Overall ██████──── 42%   │
│                                                                              │
│ ┌──────────────────┐ ┌──────────────────┐ ┌──────────────────┐              │
│ │ Chapter 1   ✓    │ │ Chapter 2   40%  │ │ Chapter 3        │              │
│ │ Title            │ │ Title            │ │ Title            │              │
│ │ Best 85%         │ │ Q8 of 20         │ │ 20 questions     │              │
│ │ [Review]         │ │ [Resume]         │ │ [Start]          │              │
│ └──────────────────┘ └──────────────────┘ └──────────────────┘              │
└──────────────────────────────────────────────────────────────────────────────┘
```

Chapter states:

- **Not started:** question count and Start action.
- **In progress:** completion bar, current position, and Resume action.
- **Completed:** completion mark, best score, Review/Retry action.
- Starting a completed chapter creates a fresh attempt without deleting the stored best score.

### Screen 5: Active quiz

#### Desktop

```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ ← Chapters     Manex A · Chapter title                  Question 8 of 20      │
│                 ████████─────────────────────────────                         │
│                                                                              │
│ ┌──────────────────────────────────────────────────────────────────────────┐ │
│ │ Reference                                                    Range label │ │
│ │                                                                          │ │
│ │ Question text                                                            │ │
│ │                                                                          │ │
│ │ [A] Answer option                                                        │ │
│ │ [B] Answer option                                                        │ │
│ │ [C] Answer option                                                        │ │
│ │                                                                          │ │
│ │ Explanation appears here after selection                                │ │
│ │                                                     [Next question →]    │ │
│ └──────────────────────────────────────────────────────────────────────────┘ │
└──────────────────────────────────────────────────────────────────────────────┘
```

#### Mobile

- Metadata stacks above the question.
- Answers remain full-width with the letter in a stable leading column.
- After selecting an answer, the explanation appears directly below the answer list.
- The Next action sits in a bottom action area after feedback; it must not obscure content.
- On long questions, scrolling the feedback into view should respect reduced-motion preference.

#### Answer behavior

1. Selecting an answer immediately locks that question, as in the current app.
2. Correct, incorrect, and unselected states use icon, label, border, and color.
3. The correct answer is always identified after submission.
4. The explanation is announced politely to assistive technology.
5. Progress is saved after every submitted answer and navigation event.
6. Keyboard shortcuts: 1-4 or A-D select an answer; Enter continues after feedback.
7. Shortcuts are disabled while focus is inside an interactive text control.

#### Leaving an attempt

- Navigating to Chapters, Home, or another app preserves the session automatically.
- Because no data is lost, do not show a disruptive confirmation dialog.
- The destination and launcher expose a Resume action.

### Screen 6: Results

```text
┌──────────────────────────────────────────────────────────────────────────────┐
│                         Chapter complete                                     │
│                                                                              │
│                              85%                                             │
│                         17 of 20 correct                                     │
│                     New best score!  Previous: 75%                           │
│                                                                              │
│              [Retry chapter]        [Choose another chapter]                 │
└──────────────────────────────────────────────────────────────────────────────┘
```

- Use a small animated score ring or progress arc.
- Celebrate a completed chapter with restrained shapes or sparkles, not a full-screen effect.
- Skip celebration when reduced motion is enabled.
- If the result is not a new best, show the best score without negative language.
- Save the result before displaying the screen.

### Screen 7: Settings

```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Settings                                                                     │
│                                                                              │
│ Appearance                                                                   │
│ Theme                         [ Light ] [ Dark ] [ System ]                   │
│                                                                              │
│ Local data                                                                  │
│ Quiz progress                 Stored on this device                          │
│                                [Reset quiz progress]                         │
└──────────────────────────────────────────────────────────────────────────────┘
```

- Theme changes apply immediately and persist.
- Reset is the only destructive interaction in this phase.
- Reset requires a confirmation dialog naming exactly what will be deleted.
- Authentication/session storage remains separate and is not removed by resetting quiz progress.

## Visual system specification

### Character

The target style is **playful utility**: clean and calm at first glance, with color, rounded geometry, small icons, and motion adding personality. It should not resemble a game leaderboard or children's learning app.

### Color roles

- Neutral page, surface, elevated surface, border, primary text, and secondary text tokens
- One dashboard brand accent
- One Quiz app accent and its subtle background variant
- Semantic success, warning, and error colors
- Each semantic color must pass contrast requirements in both themes
- Future apps can supply an accent through metadata without introducing arbitrary component styles

### Typography and density

- Continue with the system font stack initially to avoid an external font dependency.
- Use a clear type scale for page title, section title, card title, body, label, and metadata.
- Keep body text around 16px and avoid overly wide reading lines.
- Use an 8px-based spacing rhythm with compact and comfortable component variants.

### Shape and depth

- Large containers: approximately 20-24px radius
- Controls and smaller cards: approximately 12-16px radius
- Pills and progress tracks: full radius
- Shadows remain soft and are reduced in dark mode.
- Borders carry more structural responsibility than shadows.

### Motion

- Hover and press feedback: 120-180ms
- Screen/content entrance: 180-240ms
- Result celebration: under 700ms and non-blocking
- Use opacity and transform where practical.
- Under `prefers-reduced-motion: reduce`, remove non-essential movement and use instant state changes.

## Local persistence model

Use separate, versioned browser-storage records so future migrations are possible.

```text
phils-dashboard.preferences.v1
├── theme: light | dark | system
└── optional shell preferences

phils-dashboard.quiz-progress.v1
├── activeSession
│   ├── quizId
│   ├── chapterId
│   ├── questionIndex
│   ├── answers by question
│   └── updatedAt
└── quizzes by quizId
    └── chapters by chapterId
        ├── completed
        ├── bestScore
        ├── bestPercentage
        └── lastCompletedAt
```

- Validate parsed storage before using it.
- Recover gracefully from malformed or outdated data.
- Quiz identifiers and chapter identifiers, rather than array positions, are the stable storage keys.
- Do not store credentials or raw passwords in these records.

## Accessibility requirements

- Meet WCAG 2.2 AA contrast targets for text, controls, focus, and state indicators.
- Every interaction must work with keyboard navigation.
- Use visible `:focus-visible` treatment in both themes.
- Use semantic headings and landmarks in a consistent hierarchy.
- Use native buttons and links according to behavior.
- Represent progress with a semantic progress element or an equivalent accessible name and value.
- Announce authentication errors, answer feedback, saved status when relevant, and results.
- Do not communicate correct/incorrect or progress states through color alone.
- Support browser zoom and reflow without horizontal scrolling at 320px width.
- Respect reduced motion and the system color-scheme preference.

## Phase 2 acceptance criteria

The wireframe direction is ready for implementation approval when the following are accepted:

- Home is a true app launcher with Quiz as one top-level app.
- Manex A and SGS remain modules inside the Quiz app.
- The same shell supports future top-level apps.
- Desktop uses a sidebar; mobile uses a header and accessible drawer.
- The home screen includes greeting, theme control, app card, resume state, and progress summary.
- Quiz, chapter, active-session, and result states are visually distinct.
- Full attempt state and best scores persist locally.
- Leaving a quiz auto-saves instead of presenting a warning.
- Light, Dark, and System themes are available.
- Settings includes a separately confirmed reset-progress action.
- The current quiz content remains unchanged.

## Deferred work

- Real authentication and cross-device synchronization
- Backend storage
- Multi-user profiles
- XP, streaks, levels, leaderboards, or achievements
- Unfinished-app placeholders
- Quiz content editing or administration

## Approval gates

- [x] Phase 1: audit and product direction approved
- [x] Phase 2: wireframes and interaction specification approved
- [x] Phase 3: implementation approved and started
- [x] Phase 3: implementation verified with typecheck, automated tests, and production build

# Neo Lease Ready Passport: demo build brief

Clickable demo (MVP) for WFN's Technology Consulting Competition (TCC) 2026 at Ivey Business School. Client: Neo Financial (Calgary fintech). Our solution: the **Lease Ready Passport**, a feature inside the Neo app. Shown live in a 10-minute pitch to judges, including Neo representatives.

- **Due:** Sat Nov 28, 11:59 PM (deck plus demo link). Prelims Sun Nov 29 from 10:00 AM, finals 1:00 PM.
- Polish beats breadth. A demo that breaks on stage is worse than a smaller one.

## Decisions (agreed with the team, these override anything below)

- **Build order:** first a faithful copy of the actual Neo app (Part A), then the Passport features inside it (Part B). Work section by section: build, the team tests, changes, repeat. Commit only after the team approves a section.
- **Look: match the real Neo app, dark mode** (team's phone screenshots): black background, dark-grey cards (#262626), dark-grey header band behind sub-tabs, white large titles, white primary buttons with black text, blue text links, white underline on the active sub-tab, grey tab bar with white active tab. Plain text "neo" only; never copy Neo's logo files, card art, partner brand logos or photos.
- **Tab bar:** the real app has four tabs (Accounts, Insights, Rewards, Payments) and no Home tab; Accounts is the home screen. Student account = five buttons with Passport exactly in the centre: Accounts, Insights, **Passport**, Rewards, Payments. Not a student = the four real tabs with Passport in the 5th spot. Passport uses a plain icon styled like the others. A "Student account" switch in the demo controls flips between them. The demo runs as a student.
- **Secured card limit equals the deposit.** Deposit choices $50 / $100 / $300; the statement alert is calculated from the choice ($300 gives "70% of your $300 limit. Pay $130 now").
- **Pricing:** Student Start $0 with a verified school email; Student Build $0 while enrolled.
- **Two celebrations:** setting the lease goal (stamp 1) unlocks a 30-day $300 Neo Advance trial (student is on Start). Opening the card (stamp 3) celebrates "Student Build unlocked, $0 while enrolled" and previews the next trial.
- **Stamp 2** (first on-time Neo Advance payment) is earned automatically on the first "Advance 1 month".
- **Lease countdown** drops 30 days per advanced month and shows neutral "Lease season is here" copy at zero, never a negative number.
- **Demo controls:** long-press the status bar, press "." on a keyboard, or use the discreet button outside the phone frame on desktop.

## Tech

- Vite + React + TypeScript + Tailwind v4 + lucide-react. Inter bundled via `@fontsource-variable/inter`.
- No backend, no router, no animation library. All data mocked; demo state in localStorage (try/catch, versioned key).
- 390 x 844 phone frame centred on desktop (auto-scaled to fit), full-screen on a real phone (viewport under 500px wide).
- Ask before adding any other dependency.
- Deploy to Vercel (`npx vercel --prod`). Live at https://neo-lease-ready-passport.vercel.app (production domain is public; per-deployment URLs are behind Vercel sign-in).

## The case in brief

Neo wants an approach that helps students understand and build credit early, improves campus life, and grows its student segment. It must work alongside Neo's existing accounts, cards and memberships, use technology students trust, and make economic sense for Neo. Success = students opening accounts and progressing from a first credit history to staying with Neo after graduation.

### Neo's memberships (November 2026)
| Plan | Price | Credit tools |
|---|---|---|
| Essentials | Free | None. From Jan 1, 2027: $1 per e-Transfer sent, $1.50 per Neo Money card cash withdrawal, $4.99 per NSF |
| Start ("coming soon") | $0 with a payroll deposit, otherwise $4.99/mo | TransUnion score monitoring, Credit Builder, Neo Advance up to $100 (0% interest, reported to bureaus), free e-Transfers, no NSF fees |
| Build | $9.99/mo ($0 with World Elite card) | Secured credit card from a $50 deposit, reported to Equifax and TransUnion from the first limit; Neo Advance up to $300 |
| Grow | $14.99/mo | Highest limits, foreign transaction fees reimbursed, priority phone support, Neo Advance up to $500 |

Neo Mortgage is the end of the path.

### Key numbers (Exhibits 3 and 4 are fictional)
- Progressing student ~ $2,200 present value; a student who stays on Start ~ $13.
- Annual contribution per member: Start $23, Build $160, Grow $410. CAC ~ $60. Mortgage through Neo: one-time $2,500 commission.
- 1 in 5 students has no credit score or doesn't know what one is. 42% say limited credit history has already hurt them. 19% of 18 to 34 year olds build credit specifically for rentals. 37% of students with a score can't identify it.
- Operating loss $36M (FY2026E, fictional). **No cashback.**

## The problem

Students land on free Essentials (no credit tools) and never take the first credit step. Neo's differentiator, a connected path from first card to mortgage, is invisible to them. Sub-issues: access (no free credit tools, Start needs payroll, Build costs $9.99/mo), passive education, no reason to care now and some distrust of credit, the real deadline is the first lease (second-year leases signed in first year), Jan 1, 2027 e-Transfer fees, Neo can't win on rewards.

## The Lease Ready Passport

A Passport tab that walks students through real credit-building steps toward signing their first lease. Each step earns a stamp. It continues through graduation to a first home.

### Ladder
| When | Plan | What happens |
|---|---|---|
| Day 1 | Student Start | Sign up, verify school email, set a lease goal |
| First 30 days | Student Build | Open the secured card ($50 deposit) |
| Months 1 to 6 | Student Build | First statement reported, on-time streak, first score, Lease Ready around month 6 |
| Years 1 to 4 | Student Build | Rent split, longer streaks, higher-limit offers |
| Graduation | Grow (first 3 months free) or Start (free with payroll) | Grad stamp; Neo's unsecured standard Mastercard |
| 2 to 5 years after grad | Grow | Home Ready passport, then Neo Mortgage |

### Stamps (in order)
1. Set your lease goal
2. First on-time payment (Neo Advance)
3. Open your secured card
4. First statement reported
5. 3-month on-time streak
6. First credit score
7. Lease Ready (unlocks the Renter Profile)
8. Grad: Home Ready

### Milestone unlocks (trials of higher-plan features; end on their own, never auto-charge)
- Lease goal: 30 days of a $300 Neo Advance limit.
- 3-month streak: 30 days of priority phone support.
- Lease Ready: 30 days of foreign transaction fees reimbursed (reading week).
- Graduation: first 3 months of Grow free.

Guardrails: reward on-time payments, low card use and learning. Never reward spending or borrowing more. No public scores, no individual leaderboards. Never promise a specific score increase. No cashback.

### Key features
- **Statement-day alert:** "Your statement closes in 3 days. You're using 70% of your $300 limit. Pay $130 now to report under 30%." Balances are reported around the statement date, not the due date.
- **Rent split:** split rent with roommates, no e-Transfer fees on Student Start, record of who paid what and when.
- **Renter Profile:** shareable expiring link showing verified Neo account, active credit file (Equifax and TransUnion), on-time streak, card use, optional score band. Student controls what's shown. Supplements a landlord's credit check.
- **"What if" simulator:** slider showing how paying now changes reported utilization.

### Persona
Jordan K., 18, first-year at Western, in residence, part-time job, no credit score. Friends already talk about second-year housing.

## Sections

Part A (real Neo app): A1 shell and tab bar, A2 Accounts (home: rewards pill, profile, Welcome, Pay / Add funds / Move funds / Send, product cards, View all products, Refer and earn), A3 Insights (Spending / Cash Flow / Credit Score sub-tabs; Credit Score shows "Upgrade now to unlock Credit Score"), A4 Rewards, A5 Payments.
Part B (Passport): B1 onboarding, B2 Passport home, B3 milestone celebration, B4 open secured card, B5 statement-day alert, B6 demo controls (Advance 1 month, Jump to Lease Ready, Jump to Graduation, Student account, Reset), B7 Renter Profile.
Part C: full script run-through, deploy. Part D (if time): rent split, active trials, ladder view, "what if" slider.

## Live demo script (about 90 seconds)
1. Open on Accounts (home), tap Passport in the centre of the tab bar.
2. Onboarding: verified email, pick February, "Start my Passport". Celebration: $300 Neo Advance trial.
3. Passport home: countdown, stamps, timeline to first mortgage.
4. Open the secured card (Accounts > Credit), autopay in full. Celebration: Student Build unlocked.
5. Statement-day alert, pay. Utilization drops, stamp earned.
6. Demo controls: Advance 1 month a few times. Streak grows, score appears, 3-month streak trial unlocks.
7. Jump to Lease Ready: Renter Profile, toggle score band, share link.
8. (Part D) Rent split.
9. (Optional) Jump to Graduation: Grow with 3 months free, Home Ready passport starts.

## UI rules
- Short, friendly, plain copy; every screen understood in under 5 seconds.
- No em dashes and no emoji in UI copy. Line icons only (lucide).
- Contrast 4.5:1, touch targets 44px or more. Subtle transitions; celebration motion must be quick.
- All case numbers live in `src/data/content.ts`. Mock personal data must look obviously illustrative.

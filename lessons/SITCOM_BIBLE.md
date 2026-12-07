# Fault Line Live — Year 9 Geography Sitcom Bible

## Show Premise
**Fault Line Live** is a mockumentary comedy set in **Room G3** (Year 9 Geography Mapping Room, Singapore (warm Year 9 tone)). Five recurring characters — two humans and three animated subject props — turn every topic of **Year 9 Geography** into a crisp, memorable, exam-accurate episode.

## Cast & Voices (Kokoro TTS)
| Key | Display Name | Voice | Role |
|---|---|---|---|
| `ryan` | RYAN KOH, 13 | `am_puck` | Year 9 geographer · Remembers the volcano name but forgets the plate margin. |
| `ms_das` | MS DAS | `bf_emma` | Year 9 Geography Teacher · Links tectonic, climate & urban case studies. |
| `plate` | PLATE | `bm_george` | Tectonic slab card · Slides constructive, destructive & conservative margins. |
| `biome` | BIOME | `af_bella` | Living globe orb · Explains rainforests, deserts, development & cities. |
| `gauge` | GAUGE | `af_sky` | Data & fieldwork shield · Checks climate graphs and development stats. |
| `narr` | Narrator | `af_heart` | Crisp documentary narrator framing scenes and transitions. |

## Editorial & Technical Rules
1. **Source of truth:** Every definition, equation, case study, quotation, or exam trap MUST come strictly from this topic's own `guide.ts` (or `lib/topics/<topic>.ts` for `Y11Science`).
2. **Arithmetic & quotations:** Every number and sign spoken aloud MUST match the displayed working; every quotation inside quotes MUST be verbatim from `guide.ts` (use `…` for omissions).
3. **Explain technical terms on first use** clearly for the target year group.
4. **No single `*` italics or backticks** in `cap` or SVG card strings (`**bold**` only). End `META["dek"]` with `— {chapters} scenes.`.
5. **Kit registration:** Set `META["kit"] = ["sitcom", "geo9"]`.

## Visual Kit (`lessons/engine/geo9.js`)
- `geo9Director(S)` — Mockumentary director (`d.add`, `d.who`, `d.shot`, `d.mood`, `d.look`, `d.lower`, `d.pop`, `d.shake`, `d.upd`).
- `geo9Title(parent, epLine)` — Cold-open / title card for **FAULT LINE LIVE**.
- `geo9Room(parent)` & `geo9StageBg(parent)` — Primary classroom/studio set and spotlight stage.
- `geo9Cast(parent, kind, o)` — Animated cast puppets (`ryan, ms_das, plate, biome, gauge`).
- `geo9Card`, `geo9Steps`, `geo9Compare`, `geo9Stamp`, `geo9QuizScene(S, o)`.

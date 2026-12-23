# Asset sources and licences

This file lists every non-code asset PhyLingo uses, where it came from and under what licence.
Add a row whenever an external image, sound, font or data file is added.

## Laboratory

| Asset | Where | Source | Licence |
| --- | --- | --- | --- |
| Apparatus drawings for all 30 experiments (light gates, carts, clamp stands, springs, winch, lever beam, tilting platform, ripple tank, circuits and meters, charged spheres, current balance, ray box and protractor, manometer, double slit, calorimeter, syringe and pressure gauge, coil and magnet, capacitor plates) | `src/sims/*.tsx` | Drawn for PhyLingo as inline SVG in the source code | Same as the project |
| Catalogue thumbnails | `src/sims/thumbs.tsx` | Drawn for PhyLingo as inline SVG | Same as the project |
| Charts and data-logger traces | `src/components/Chart.tsx` | Generated at run time from the learner’s own measurements | Same as the project |

| Laboratory photos | `src/sims/photos/` | [Per-image credits, licences and source URLs](src/sims/photos.ts), also shown in each lab | Numeric entries denote CC BY-SA versions. Images resized for display. |
| Ferrari 458 Italia | `src/sims/assets/italia.glb` | [vicent091036](https://sketchfab.com/models/57bf6cc56931426e87494f554df1dab6) via Three.js examples. Recompressed, adjusted materials and animated wheels. | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| Earth and clouds | `src/sims/assets/earth_*` | [Three.js planet textures](https://github.com/mrdoob/three.js/tree/dev/examples/textures/planets) | Three.js example assets |
| Lunar map | `src/sims/assets/moon_1024.jpg` | NASA/GSFC/Arizona State University, Lunar Reconnaissance Orbiter | NASA imagery |

The catalogue and the panels above each experiment show reference images. The apparatus and motion are rendered separately in Three.js or SVG.

## Rest of the app

| Asset | Where | Source | Licence |
| --- | --- | --- | --- |
| Piko mascot and app icons | `src/components/Piko.tsx`, `public/icons`, `scripts/make-icons.cjs` | Drawn for PhyLingo | Same as the project |
| Lesson visuals | `src/visuals/*.tsx` | Drawn for PhyLingo as inline SVG | Same as the project |
| Sound effects | `src/utils/sound.ts` | Synthesised in the browser with the Web Audio API; no recorded audio files | Same as the project |
| Narration | `src/services/narration.ts` | The browser’s built-in speech synthesis voices; nothing is bundled | Provided by the learner’s device |
| Fonts: Plus Jakarta Sans, JetBrains Mono, STIX Two Text | Loaded from Google Fonts in `index.html` | Google Fonts | SIL Open Font License 1.1 |

## Topic photographs (v6) and lesson-opening pictures (v7)

Data in `src/data/topicImages.ts`. Since v7 learner-facing pictures (`TopicPhoto`, lesson openings)
carry no credit strip; every credit is listed on the in-app **Image credits** page (`/credits`,
linked from Settings and the Help Center). Lesson openings (`src/data/openings.ts`) reuse these
pictures, one per unit or the course default, with Piko pointing at one detail. All from Wikimedia Commons. Licence and author were read from each file
page on 24 November 2026. Every file was cropped to 16:9 and resized to 1200 px and 600 px WebP
(changes are indicated in the on-screen credit as "cropped and resized").

| File in `public/images/topics/` | Used for | Commons file | Author | Licence |
| --- | --- | --- | --- | --- |
| `foundations*.webp` | Foundations | [2020_Suwmiarka_cyfrowa.jpg](https://commons.wikimedia.org/wiki/File:2020_Suwmiarka_cyfrowa.jpg) | Jacek Halicki | CC BY-SA 4.0 |
| `mechanics*.webp` | Mechanics | [A_Laser_train_in_the_first_vertical_loop_at_Dorney_Park…](https://commons.wikimedia.org/wiki/File:A_Laser_train_in_the_first_vertical_loop_at_Dorney_Park,_July_2001_-_ThrillZing.jpg) | ThrillZing | CC BY 4.0 |
| `statics*.webp` | Statics | [Creissels_et_Viaduct_de_Millau.jpg](https://commons.wikimedia.org/wiki/File:Creissels_et_Viaduct_de_Millau.jpg) | Stefan Krause, Germany | CC BY-SA 3.0 (also GFDL) |
| `ripple*.webp` | Waves (default) | [Two-point-interference-ripple-tank.JPG](https://commons.wikimedia.org/wiki/File:Two-point-interference-ripple-tank.JPG) | Armedblowfish | BSD |
| `waves*.webp` | Waves · Light and Optics | [Light_spectrum_on_a_wall…](https://commons.wikimedia.org/wiki/File:Light_spectrum_on_a_wall_caused_by_sunlight_going_through_prism_and_then_through_handmade_glass.jpg) | Pittigrilli | CC BY-SA 4.0 |
| `electricity*.webp` | Electricity and Magnetism | [2008.06.07.202332_Lightning_Empire_State_NYC.jpg](https://commons.wikimedia.org/wiki/File:2008.06.07.202332_Lightning_Empire_State_NYC.jpg) | Hermann Luyken | CC BY-SA 3.0 (also GFDL) |
| `teaman*.webp` | Advanced (default: heat) | [A_man_dressed_in_a_dark_coat…pours_tea…](https://commons.wikimedia.org/wiki/File:A_man_dressed_in_a_dark_coat_and_black_hat_pours_tea_from_a_white_teapot_into_a_cup_on_a_balcony.jpg) | Shixart1985 | CC BY 2.0 |
| `advanced*.webp` | Advanced · Gases, Fluids | [Balloons_at_the_Gatineau_Hot_Air_Balloon_Festival.jpg](https://commons.wikimedia.org/wiki/File:Balloons_at_the_Gatineau_Hot_Air_Balloon_Festival.jpg) | Keith Pomakis | CC BY-SA 2.5 |
| `tunnel*.webp` | Aerospace (default: flight) | [Cave-of-the-winds_NASA_L-81-7333.jpg](https://commons.wikimedia.org/wiki/File:Cave-of-the-winds_NASA_L-81-7333.jpg) | NASA Langley Research Center | CC0 |
| `aerospace*.webp` | Aerospace · Orbits, Space Missions | [International_Space_Station_after_undocking_of_STS-132.jpg](https://commons.wikimedia.org/wiki/File:International_Space_Station_after_undocking_of_STS-132.jpg) | NASA / Crew of STS-132 | Public domain |
| `lhc*.webp` | IPhO 2016 T3 (Large Hadron Collider) | [LHC_dipole_magnets.jpg](https://commons.wikimedia.org/wiki/File:LHC_dipole_magnets.jpg) | alpinethread | CC BY-SA 2.0 |

**AI illustrations (v7, approved by the owner):** generated for PhyLingo on 24 November 2026 with
the ElevenLabs image tool (cheapest image model), resized to 16:9 1200/600 px WebP, and labelled
"AI illustration" on the credits page (`kind: 'ai-illustration'`). Each was checked for correct
physics before use; one (a caliper whose jaws did not grip the block) was rejected.

| File in `public/images/openings/` | Used for | Scene |
| --- | --- | --- |
| `foundations-u1*.webp` | Foundations · The Physicist's Toolkit | A student releases a ball at the top of a wooden ramp; stopwatch and notebook on the bench |
| `electricity-u1*.webp` | Electricity · Electric Charge | A rubbed balloon held above a head, hair rising towards it |

Further unit and lesson pictures wait for more image credits; the free tier's daily image limit
stopped generation after three images. Until then each unit uses its course picture.

## Physics data

Constants and material values used by the simulations (g = 9.81 m/s², k = 8.99 × 10⁹ N·m²/C²,
ε₀ = 8.85 × 10⁻¹² F/m, specific heat capacities of water, aluminium, copper, iron and lead, typical
relative permittivities of polythene and mica) are standard textbook values. Where a value is a typical
value rather than an exact one, the experiment says so in its model notes.

No text, images, branding or code from other learning products (including ZuildLab or Duolingo) is used.

## v5 additions

| Asset | Where | Origin |
|---|---|---|
| 32 starter avatars (8 Piko expressions, 6 space explorers, 8 animals, 5 laboratory characters, 5 physics illustrations) | `src/data/avatars.tsx` | Drawn for PhyLingo as simple SVG shapes in this repository. No photographs, stock art or third-party characters. |
| Certificate designs (mastery, consistency, applied, experimental, Olympiad) | `src/services/certificate.ts` | Drawn on canvas in code (frames, day marks, graph paper, wave traces, orbits). |
| Olympiad problem diagrams and the pendulum data set | `src/pages/Olympiad.tsx`, `src/data/olympiad.ts` | Original. The pendulum data were generated from g = 9.81 m/s² with a 0.20 s timing offset and random noise, and the worked answers are recomputed from the table in `tests/olympiad.test.ts`. |
| Piko's voice | `lib/voice.mjs` | Not yet created. It will be an original ElevenLabs voice designed from the brief in `docs/PIKO-VOICE.md`; no audio is in the repository. |

## IPhO 2016 exam booklet pages (v7)

`public/ipho/2016/p4.webp` … `p40.webp` are pages 4–40 of the official IPhO 2016 exam booklet ("IPhO 2016
Exam Problems", 47th International Physics Olympiad, Zurich 2016, published by the Swiss organisers
(Verband Schweizer Wissenschafts-Olympiaden):
https://science.olympiad.ch/fileadmin/user_upload/Archiv/Public/Reports_Intl_Olympiads_in_Switzerland/Final_Report_IPhO_2016/Exams-IPhO-2016-International-Physics-Olympiad.pdf).
Rendered at 110 dpi and saved as 1000 px WebP, unchanged otherwise. They are shown beside the workspace
with a credit line and a link to the PDF. The official answers used for automatic checking come from
the IPhO archive (ipho-new.org, download 671: T2 and T3 solutions and marking schemes). If the
organisers ask, the pages can be replaced by the link alone.

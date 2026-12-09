# Release notes · Journey Through the Ear (SHS 240)

**GitHub Pages:** [Open the interactive review website](https://wyr186.github.io/speech-hearing-science/)

## 3D auditory pathway — 2026-12-09

- [Live 3D pathway](https://wyr186.github.io/speech-hearing-science/index.html?lang=mixed&stage=pathway&v=61b478e): station 6 now uses a rotatable WebGL scene instead of forcing a flat diagram. Includes bilateral cochleae, auditory nerves, brainstem, cerebellum, thalamus and cerebral hemispheres; paired relay anchors and animated ascending, crossing, bypass and descending tracts. Existing bilingual tasks and 2D step-view fallback are retained.
- Anatomical teaching schematic, not a specimen scan. The nerve-to-brain camera transition is still a separate scene; continuous multiscale integration and finer anatomical surface detail remain future work.
- Commits: [3D scene `afa2706`](https://github.com/WYR186/speech-hearing-science/commit/afa27063482c67ae49c106c7a1865c4d2cc326b7), [deployed entry `61b478e`](https://github.com/WYR186/speech-hearing-science/commit/61b478ec9c20a16b2782bba86eebc140dd78170b). [Pages run #15](https://github.com/WYR186/speech-hearing-science/actions/runs/48241782061) succeeded.
- Tests: JavaScript syntax and actual Three.js geometry construction (16 bilateral anchors, finite geometry); live desktop WebGL and labels, bypass and descending controls, 2D toggle and return to 3D. No console warnings/errors in the checked view. Mobile and full regression testing were not performed.

## Unified cochlea & hair-cell anatomy — 2026-12-08

- [Live integrated model](https://wyr186.github.io/speech-hearing-science/index.html?lang=mixed&stage=cochlea&v=6f7a81d): the cochlea and Organ of Corti now share one persistent 3D scene. Representative samples of one inner and three outer hair-cell rows follow the basilar membrane in the scala media, with supporting cells and stereocilia. A higher-detail patch is permanently mounted at a fixed anatomical location rather than cloned, swapped, or relocated with frequency. The same patch is visible in unrolled and spiral forms.
- The contextual entry and station controls approach that site and zoom into the existing geometry; the return link zooms out to the same cochlea. Chamber-wall transparency and ion-particle size are adjusted for a clear close-up without removing the basilar membrane or the surrounding anatomy. Existing hair-cell lesson and M8 review lab remain intact.
- Educational model with representative cell counts, exaggerated scale and displacement; not a specimen scan or a diagnostic tool.
- Commits: [shared geometry `2cde99a`](https://github.com/WYR186/speech-hearing-science/commit/2cde99a4d43805699a906231f0a121aa858e3863), [navigation `bae49e4`](https://github.com/WYR186/speech-hearing-science/commit/bae49e4e1bc173a7a84e1f76b8799754f17656c8), [close-up rendering `7076806`](https://github.com/WYR186/speech-hearing-science/commit/70768069cfd9fb57ce2d934360e289d6ec272b74), [deployed `6f7a81d`](https://github.com/WYR186/speech-hearing-science/commit/6f7a81dc67ec888ca63bde672aee9634fe15a915). [Pages run #14](https://github.com/WYR186/speech-hearing-science/actions/runs/48194556090) succeeded. JavaScript syntax passed; live browser verified the versioned script, unrolled-to-hair-cell zoom, reverse zoom, spiral morph and spiral-to-hair-cell zoom, and no browser console errors or warnings in the checked views. Workflow emitted an existing Node.js 20 deprecation warning; mobile and expanded regression testing were not performed in this change.

## Continuous cochlea-to-Corti zoom — 2026-12-08

- [Live cochlea](https://wyr186.github.io/speech-hearing-science/index.html?lang=mixed&stage=cochlea): direct rail clicks and the contextual Organ of Corti entry now target the selected-frequency location along the basilar membrane (within scala media), highlight the local cross-section, and zoom toward an embedded, scaled copy of the existing Corti model. The surrounding cochlear context fades as the model reaches the matched camera pose. Reduced-motion and 2D modes retain instant navigation.
- Commits: [`c3dedd3`](https://github.com/WYR186/speech-hearing-science/commit/c3dedd33978ac8a826f4217e155f9c48a43124e9) and [`d23bcc4`](https://github.com/WYR186/speech-hearing-science/commit/d23bcc4ecffff3768e89c8b0ff3fdea6efb8df3e). JavaScript syntax passed; [Pages run #11](https://github.com/WYR186/speech-hearing-science/actions/runs/48192631749) published the transition. Live rail click verified the highlighted section, embedded model, final Corti scene, and no console errors. Corrected the contextual navigation layout to remain inside the scrollable panel in [`11161d6`](https://github.com/WYR186/speech-hearing-science/commit/11161d65f5d63a3f65a163d4ce24f9bcba35dc82). [Pages run #12](https://github.com/WYR186/speech-hearing-science/actions/runs/48192958795) succeeded at [`81c2094`](https://github.com/WYR186/speech-hearing-science/commit/81c209470fb6853eac02097628f277508cc3e8a9). Live verification: corrected panel no longer overlaps lesson content; contextual link from spiral mode completes the zoom, M8 opens from Hair cells, its return link points back to Hair cells, and no browser console errors were observed.

## Module 8 · 3D microscopy & cochlear bridge — 2026-12-08

- [Cochlea entry](https://wyr186.github.io/speech-hearing-science/index.html?lang=mixed&stage=cochlea) and [Organ of Corti entry](https://wyr186.github.io/speech-hearing-science/index.html?lang=mixed&stage=hair-cells) now show a contextual link into [Module 8 · Hair cell lab](https://wyr186.github.io/speech-hearing-science/module-8.html?lang=mixed#l19). Return links preserve the selected language and anatomical station.
- Added original WebGL 3D models: a pear-shaped inner hair cell with three graded stereocilia rows, tip links, cutaway nucleus, basal ribbon synapses and auditory fibers; three outer hair cell rows with two longitudinal examples per row, voltage-dependent length and Prestin-rich lateral walls. Orbit, zoom, cutaway, labels, slow-motion animation and default-on ion X-ray. Controls remain synchronized with the existing relative transduction and amplifier models. All seven SVG charts and the quiz are retained; 2D fallback remains available.
- Code commits: [`f29d59a`](https://github.com/WYR186/speech-hearing-science/commit/f29d59a61ab7cc8dba2de9dde4b0d4ffc48a3608) (M8), [`a5b405d`](https://github.com/WYR186/speech-hearing-science/commit/a5b405d0130a953fc6f959fd184c7028c63c70e2) (cochlear bridge).
- Pre-deployment checks: both inline scripts parse, unique HTML IDs, finite WebGL procedural geometry in mocked rendering, and OHC length responds to depolarization. All models are original teaching approximations, not tissue reconstructions or diagnostic simulations. [Pages run #10](https://github.com/WYR186/speech-hearing-science/actions/runs/48192105949) succeeded. Live-browser checks passed: IHC deflection at +100% (MET 85%, Vm −31 mV, release 80/100); blocking Ca²⁺ gives release 0/100; cutaway/orbit and −30 mV OHC shortening to 82% work; no browser console errors.

## Module 7 refinement — 2026-12-08

- [Live volumetric neuron](https://wyr186.github.io/speech-hearing-science/module-7.html?lang=mixed&v=d7d8-0ef7#l17): replaced near-planar dendrites with 14 spatially oriented primary branches and irregular, tapered secondary and tertiary branches. Rebuilt terminal boutons and neighboring dendrite in 3D; added oblique, front, top, and back camera presets and unrestricted orbit. Cutaway faces the current camera.
- Default-on Signal X-ray draws gold activity markers and fading trails above the tissue depth buffer, including during pause and seek; added node activation rings and distinct synaptic particles. Optical overlay is schematic, not literal individual-ion travel.
- Commits: [`d7d8f39`](https://github.com/WYR186/speech-hearing-science/commit/d7d8f39d64ba9592733ff10a4eb093098355de50) (signal overlay), [`0ef7e53`](https://github.com/WYR186/speech-hearing-science/commit/0ef7e5347d1f2b8b145d63403bd27af6863f6820) (volumetric anatomy). [Pages run #8](https://github.com/WYR186/speech-hearing-science/actions/runs/48186494635) and [run #9](https://github.com/WYR186/speech-hearing-science/actions/runs/48186897806) succeeded.
- Tests: JS syntax, unique IDs, finite procedural geometry, signal overlays and toggle, preserved AP/conduction/synapse behavior. Visually verified oblique and top views and a paused 50% signal; back view, 60% seek, X-ray toggle, synaptic endpoint and reset verified on the live page with no console errors. Model remains an original generalized multipolar teaching illustration, not a reconstructed auditory neuron.

## Visual upgrade — 2026-12-08 · Module 7

- [Module 7 · Neurons Review Lab (live)](https://wyr186.github.io/speech-hearing-science/module-7.html?lang=mixed#l17) now includes an original full-width WebGL 3D multipolar neuron with organic branching, shaded soma, visible nucleus in cutaway mode, layered myelin, nodes of Ranvier, axon terminal arbor and neighboring dendrite.
- Drag or use arrow keys to rotate; zoom, anatomy selection, bilingual labels, play/pause, adjustable speed and scrub through input, integration, propagation, terminal arrival and transmitter release. Browser fallback retained.
- Redesigned continuous/saltatory conduction, smooth AP graph and chemical synapse illustrations; added playback controls while preserving existing step controls, diffusion, quiz and lesson content. The model is a generalized teaching schematic, not a literal auditory ganglion cell or quantitative simulation.
- Implementation commit [`4194cdb`](https://github.com/WYR186/speech-hearing-science/commit/4194cdba4ec93773f096076c6855e7fb783cab49); [Pages run #7](https://github.com/WYR186/speech-hearing-science/actions/runs/48185720143) completed successfully.
- Tests: JS syntax, unique IDs, finite geometry, simulated rendering/phase controls, threshold and Ca²⁺ block; live WebGL screenshot visually verified, cutaway/label visibility, timeline seek, playback/pause, keyboard rotation, reset, AP and conduction step, synaptic block; no console errors observed. Other modules and 3D ear unchanged.

## Phase 7 — 2026-12-08 · Module 12 (L27)

- **Live website:** [Journey Through the Ear](https://wyr186.github.io/speech-hearing-science/) · [Module 12 · Speech Recognition in Noise](https://wyr186.github.io/speech-hearing-science/module-12.html) · [Lesson 27](https://wyr186.github.io/speech-hearing-science/topics/l27.html).
- Seven bilingual review sections: SNR calculator; adjustable digital SNR real synthetic speech mixer (three original target sentences; steady/fluctuating noise and same/different-voice competing speech); energetic/informational masking and glimpsing; spatial release (SRM), head-orientation release (HORM), EHF and illustrative SRT curves; cocktail-party cues; children/adults; 18 original explained questions.
- Verified the Dec 8 supplementary ZIP CRC and aligned with L27 lecture, ASHA symposium lecture, class review notes, LA27 and official final study guide. No private coursework, quiz screenshots or recordings published. Quiz 12 not independently verified; questions are original. All models illustrative, not diagnostic; audio opt-in, default 15% gain control, stop and shared peak scaling.
- Implementation commit: [`fc12c89`](https://github.com/WYR186/speech-hearing-science/commit/fc12c899a725d3d87ed8675698bba155ed4342c8) (fc12c899a725d3d87ed8675698bba155ed4342c8).
- Deployment: [Pages run #6](https://github.com/WYR186/speech-hearing-science/actions/runs/48172704722) completed successfully for this commit; live Module 12 and L27 language-preserving redirect verified.
- Tests passed: JavaScript syntax, unique IDs/anchors, numerical SNR invariance, frequency/angle model, SRT 50% criterion, RMS normalization and peak limiting, all 18 correct quiz responses, language/navigation, five MP3 streams. Live browser verified equal-level adjustment, same-voice speech playback at zero volume, Stop, Chinese mode, quiz grading, and no console errors. Homepage shows M6–M12 links. Existing M5–11 pages and 3D assets unchanged.
- Remaining: comprehensive final-exam review (M6–12) and 50-question mock exam intentionally deferred to next phase. Numeric model outputs and speech clips are not clinical or measured research data; mobile hardware audio and calibrated SPL not tested.

## Phase 6 — 2026-12-08 · Module 11 (L25–26)

- [Module 11 · Binaural Hearing & Speech](https://wyr186.github.io/speech-hearing-science/module-11.html) — stereo ITD/ILD and duplex theory, HRTF/spectral cues, MAA, binaural advantages, source-filter and formant models, vowel space, lack of invariance.
- Six study sections, opt-in synthesized stereo tones/vowels with volume and stop, 20 original questions with bilingual explanations, L25/L26 links. M5–10 and 3D assets preserved.
- Revalidated all three ZIPs; official Dec 8 supplement includes L25/L26, verified Quiz 11 and LA25/26; MSO/LSO and numeric models identified as supplemental explanations.
- Implementation commit: [`b9ba551`](https://github.com/WYR186/speech-hearing-science/commit/b9ba551f58d918eed1d2e6eb9239213d2efdee3c) (b9ba551f58d918eed1d2e6eb9239213d2efdee3c).
- Deployment: [Pages run #4](https://github.com/WYR186/speech-hearing-science/actions/runs/48157085673) succeeded for this commit. Live Module 11 URL and both L25/L26 redirects verified in browser; homepage exposes M6–M11 links.
- Tests passed: JavaScript syntax, HTML/anchors, automated localization symmetry/signs/frequency, HRTF, better-ear SNR, formants, quiz grading (20/20), locale/relative paths, mock Web Audio, and live browser frequency/preset/language switching, zero-volume audio start/stop, quiz grading, and console error check (none observed).
- Link audit found missing pre-existing L15/L16 redirect pages; added redirects to the existing Module 6 sections without changing its content. All M6–M11 lab pages and L15–L26 topic targets exist. [Pages run #5](https://github.com/WYR186/speech-hearing-science/actions/runs/48157515899) succeeded for link-repair commit `b926490ab55d733c397b9c7d0a873b582ceeb5b2`; L15 and L16 redirects confirmed live with language and anchor preserved.
- Remaining: actual headphone localization accuracy is not measured; no calibrated diagnostic claims. Full M12 and comprehensive final review are next. The Pages workflow remains manually triggered.

## Phase 5 — 2026-12-06 · Module 10 (L23–24)

- [Module 10 · Auditory Perception](https://wyr186.github.io/speech-hearing-science/module-10.html) — auditory streaming with alternating/galloping tones, frequency/tempo/timbre/spatial cues and harmonic grouping, equal-loudness contours calculated from the historical ISO 226:2003 model, phon/sone and SPL ratios, missing fundamental, shifted harmonics and noisy-complex examples.
- Added opt-in synthesized audio with global volume/stop controls, synchronized spectra and waveforms, 17 original exam-style questions, and L23/L24 topic links. Audio is relative and not a calibrated hearing test.
- Source alignment: official L23/L24, final study guide, LA23/LA24 and archived Quiz 10 concepts. Module 11 remains pending primary lecture materials.

## Phase 4 — 2026-12-06 · Module 9 (L21–22)

- [Module 9 · Auditory Brain & Psychophysics](https://wyr186.github.io/speech-hearing-science/module-9.html) — dual-ear ascending pathway, obligatory relays, tonotopy, cortical what/where, corticofugal/MOC/LOC and amplifier feedback.
- Three threshold experiments (constant stimuli, limits and adjustment), virtual listener or opt-in relative audio, sensitivity versus bias, Weber/JND and duration demos, ACSLIMA sequence and 14 original exam-style questions.
- All diagrams/models are schematic; audio is not a calibrated hearing test. Aligned with the official final guide, L21–22, LA21–22 and archived Quiz 9 concepts.

## Phase 3 — 2026-12-06 · Module 8 (L19–20)

- [Module 8 · Hair Cells & Auditory Codes](https://wyr186.github.io/speech-hearing-science/module-8.html) — six interactive experiments: stereocilia and K⁺/Ca²⁺ transduction, IHC/OHC and prestin feedback, AC/DC receptor potentials, three rate-level fiber types, neural tuning/recruitment/place coding, and phase locking/volley.
- Added 16 original practice questions and repaired links for L19/L20; retained previous modules and the original 3D models.
- Source alignment: official L19/L20 slides, final study guide, LA19/LA20 concepts and quiz review.

## Phase 2 — 2026-12-06 · Module 7 (L17–18)

- [Module 7 · Neurons Review Lab](https://wyr186.github.io/speech-hearing-science/module-7.html) — neuron anatomy, selective permeability, action potential, conduction, chemical synapse, and 12 exam-style checks.
- Added bilingual Module 7 navigation, repaired L17/L18 topic links, and preserved the original 3D journey and Module 6.
- Source alignment: official L17/L18 slides, LA17/LA18, final guide and supplementary review concepts.

## Phase 1 · Module 6 (L15–16)

- [Module 6 · Cochlea Review Lab](https://wyr186.github.io/speech-hearing-science/module-6.html) — anatomy, travelling wave, Békésy experiments, tuning curves, self-check.

See [the roadmap](REVIEW_ROADMAP.md) for the remaining modules. Pages links reflect the latest successful Pages deployment, which may lag behind commits to main.

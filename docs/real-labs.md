# Phylingo laboratory guide

Run `npm ci` and `npm run dev` from the project root. Open Laboratory and choose an experiment. Free exploration exposes the scene controls immediately. Guided mode keeps the course objectives, assessment, and progress system. The English offline preview opens on Newton’s second law and keeps its notebook in memory until reload. It does not sign students in.

## Classroom sequence

The reference was the physics catalogue at [Zuild Lab](https://zuildlab.uz/). I reviewed the six subject lists, the spring lesson flow and the introduction to free fall. The reference free-fall 3D view did not load during review. The spring lesson connected an everyday scale to a prediction, measurements, graphs and questions. Phylingo uses its own experiments, code and images.

| Reference topic | Related Phylingo work |
| --- | --- |
| Mechanics | Motion, forces, energy, equilibrium, oscillations and waves |
| Optics | Reflection, refraction and double slits |
| Thermodynamics | Gas laws and specific heat |
| Electromagnetism | Charges, forces, circuits, induction and capacitors |
| Quantum physics | Double slits and nuclear decay are related topics. The optical slit model shows wave intensity. |
| Astrophysics | Orbits, rockets and the binary-star exploration |

## Five investigations

1. **Car**. Set force to 20 N and turn off friction. Start with 5 kg, then repeat with 10 kg. Compare the two velocity slopes. They should be 4 and 2 m/s². The Ferrari is a scale model. Mass and performance numbers are teaching inputs.
2. **Free fall**. Set Earth, 5 m, zero initial velocity and steel ball. Drop the pair in air and record a row. Repeat in vacuum. The broadside feather is modelled with constant drag coefficient and area. A real feather can tumble. In the course, the guided height investigation initially compares the same object in vacuum and air. Choose Ball vs feather to change modes.
3. **Hooke’s law**. Hang 100 g and then 200 g on the 20 N/m spring. Compare the settled extensions of 4.905 cm and 9.810 cm. The time plot shows damping after a small displacement. The static plot uses equilibrium extension. Beyond the elastic limit the bounce is illustrative.
4. **Rocket**. Use the same engine for both flights. Launch with 1,000 kg of fuel. Watch acceleration rise as the fuel burns, then watch speed stay constant. Pin the result and record a row. Repeat at 2,000 kg. The speed gain grows by a factor of ln(3)/ln(2), about 1.585. The model has 1,000 kg dry mass and a constant 50 kg/s mass flow. Earth is scenery. No atmosphere or gravity acts on the rocket.
5. **Moon**. Launch at 1.00 times circular speed and then at 1.10. Compare period and eccentricity. Earth and Moon are enlarged until you select True scale. Positions are relative to Earth in an ideal two-body model at an initial separation of 384,400 km. The guided satellite investigation opens in Satellite mode.

## Implementation

- The 36 experiments share a Three.js viewport with selectable diagrams and a WebGL 2 fallback to SVG. Buoyancy, binary stars and coupled springs are extra free-play scenes requiring WebGL 2.
- `src/sims/Guide.tsx` maps photographs and prompts to the experiment catalogue. Some labs share subject photographs. Credits and file licences are in `ASSETS.md` and `src/sims/photos.ts`.
- `src/sims/Bench.tsx` and `src/sims/world.ts` manage cameras, scene objects, asset loading and disposal. `src/physics/liveLabs.ts` contains the burn and damping models.
- Verify changes with `npm run build` and `npm test`. The Vite production build includes the local model and texture assets.

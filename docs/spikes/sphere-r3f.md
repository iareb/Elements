# Spike: sphere-r3f

December 14, 2026. Branch `spike/sphere-r3f` (never merged, deleted on December 27, 2026).

> **Note of December 16, 2026.** M4 draws the globe in SVG instead ([globe-svg](globe-svg.md)). This report stays valid for the figures that will need three.js.

**Question.** Does a draggable geodesic triangle on a rotating sphere, with React Three Fiber, run smoothly on the maintainer's phone? How much does it weigh, loaded only by the lessons that use it?

**Answer: yes. It weighs 247 kB compressed, in a file of its own that the home page never loads.**

- **Smooth on the phone.** During every gesture the display ran at 90 Hz, with a median frame of 11.1 ms. In the final trial, none of the 1,079 frames of turning and 635 of dragging was slow. In the four earlier trials the longest frame took 34 ms, about three intervals.
- **Quick to appear.** The first frame came 0.7 s after opening the page over the local network, and 2.6 s over a slow connection, download included.
- **Three lessons for the reader of M4, all about colour:**
  - **Tone mapping off.** React Three Fiber turns on tone mapping by default, and it changes the palette's colours.
  - **No physical material** for the sphere. The physical material draws the sphere a little darker than its colour; a Lambert material gives the colour exactly.
  - **No shade in the light theme.** Any darkening of the sphere toward its rim takes bluish green under 3:1 there.

  With these, every colour on screen is exactly the palette's, and the contrasts are those computed in the [palette spike](palette.md).

The trial ran on the maintainer's phone alone, over wireless debugging: `adb` injected the gestures, no finger made them (see the limits).

![The sphere on the phone: at start, after dragging the vertices, turned until the triangle is behind, and in the light theme](sphere-r3f-phone.png)

## What was built

`src/spikes/SphereSpike.tsx` is a throwaway page at `#sphere`. The branch also carries copies of the files it uses from the earlier spikes: the sphere from `space-contract` and the palette from `palette`. `React.lazy` loads it, so three.js and React Three Fiber are a separate file that the home page never downloads.

- **The sphere and the triangle** come from the `space-contract` spike (`src/engine/space/curved.ts`). Sides follow `sphere.along` and angles come from `sphere.angle`; their sum is shown live, and is over 180°, as on any sphere. The sides are thin tubes just above the surface. The arcs at the vertices take the palette's three class colours only so the colours can be seen in 3D: the triangle's angles are not equal.
- **One gesture, two meanings.** A touch within reach of a visible vertex drags that vertex along the sphere. A touch anywhere else turns the sphere, so that the point under the finger follows it. The reach is 0.14 of the radius: on the phone, a circle about 54 CSS pixels across. WCAG 2.2 asks for at least 24 by 24 (success criterion 2.5.8, level AA).
- **The camera** fits the whole sphere in the narrower side of the screen, with some room around it. On a phone held upright, the narrower side is the width.
- **The labels** A, B, C are HTML over the canvas. Each frame places them away from the middle of the triangle, and hides them when their vertex goes behind the sphere.
- **Frames on demand** (`frameloop="demand"`): a frame is drawn only when something moves, not 60 or 90 times a second at rest. This saves the battery.
- **The page measures itself:** the display's rate at rest, the interval between frames during each gesture, and the time to the first frame. A script on the computer reads the numbers through Chrome's debugging protocol, takes screenshots, and leaves the phone as it found it (tab closed, home screen). It stops if the phone is in use. The script and the colour measurement stay outside the repository, since they drive one particular phone over `adb`.

**Versions:** three 0.187.0 and @react-three/fiber 9.8.2, with React 19.3. Fiber 9 asks for React 19.0 to 19.3.

## The phone

| | |
| --- | --- |
| Model | Motorola edge 60, Android 17 |
| Browser | Chrome 159 |
| Graphics | Mali-G615 MC2: WebGL 2 through ANGLE on OpenGL ES 3.2 |
| Page | 433 × 814 CSS pixels, device pixel ratio 2.81 |
| Drawing | React Three Fiber caps the ratio at 2, so about 870 × 1630 pixels |

The phone's theme was dark; the light theme was emulated through the debugging protocol.

## Smoothness

Each trial runs:

- six turns and six vertex drags, each a straight 1.2 s swipe injected with `adb shell input swipe`;
- then two slow 2.5 s turns, which take the triangle behind the sphere and back.

Final trial:

| Gesture | Frames | Median | 95th percentile | Longest | Slow frames |
| --- | --- | --- | --- | --- | --- |
| Turning | 1079 | 11.1 ms | 11.7 ms | 13 ms | 0 |
| Dragging a vertex | 635 | 11.1 ms | 11.7 ms | 13 ms | 0 |

- **The display changes rate with touch.** At rest it ran at 60 Hz (16.7 ms per frame); during gestures it ran at 90 Hz (11.1 ms). A frame counts as slow when it takes more than half again the median frame of its own gesture.
- **In the four earlier trials** (the same gestures; in the first, the camera did not yet fit the sphere to the screen, and the later ones tried the colour changes described below) a few frames were longer: the longest took 34 ms and 26 ms while dragging, and 17 ms while turning. The first two trials counted slow frames against the rate at rest, so their counts are not comparable; only the longest frames are given. A finger would hardly notice. Drags cost more, because each move rebuilds the three sides and the three arcs. A figure with many more lines would rebuild them all, so M4 should rebuild only what a drag changes.

## Weight

| File | Size | Compressed (gzip) |
| --- | --- | --- |
| The app, home page | 224.5 kB | 70.8 kB |
| The sphere, at `#sphere` only | 929.3 kB | 247.0 kB |

three.js did not make the app's file grow. It grew by 2 kB: the palette and the code that loads the sphere's file. Vite warns that the sphere's file is over 500 kB before compression; the warning matters for files loaded at start, and this one is not.

**Time to the first frame on the phone,** without the browser's cache:

| Connection | Sphere code running | First frame |
| --- | --- | --- |
| Local network (the computer) | 0.27 s | 0.70 s |
| Throttled: 10 Mbit/s, 40 ms | 0.64 s | 0.92 s |
| Throttled: 1.6 Mbit/s, 150 ms | 2.27 s | 2.56 s |

The throttled values are not standard profiles: they were chosen to stand for a fair mobile connection and a poor one. Between the code running and the first frame, 0.3 to 0.4 s go to starting WebGL and compiling shaders. A lesson can hide all of this by starting the download while the reader is on the steps before the sphere.

## Colour in 3D

The colours were read back from the phone's screenshots, pixel by pixel. The sphere's shades are sampled away from the lines.

**First trial: tone mapping.** React Three Fiber's `Canvas` uses ACES Filmic tone mapping by default. Its documentation, for `flat`: "Use `THREE.NoToneMapping` instead of `THREE.ACESFilmicToneMapping`". Tone mapping drew the dark sphere darker than the background. With `flat`, and with the sRGB colour management that React Three Fiber leaves on, the lines come out in the palette's exact colours: the ink and each class colour appear on screen with their exact hex values. A hex colour of `palette.ts` can go to three.js as it is.

**Second and third trials: shading.** The sphere was shaded so that its rim was darker than its centre, which helps it look round. In the light theme the rim then took vermillion and bluish green under 3:1:

- at 75% of the light on the rim: 2.48 and 2.35;
- at 93%: 3.04 and 2.88.

The palette leaves no room for shade: bluish green is only at 3.25 on the flat surface. In the dark theme, a darker rim only adds contrast to the light lines.

**Fourth trial: the material.** Even with no shade at all, the physical material (`meshStandardMaterial`) drew the light sphere at (236–240, 235–239, 231–234) instead of its colour (242, 241, 236), because of its specular term. A Lambert material (`meshLambertMaterial`) has none, and with the light of an ambient light alone it gives the surface colour exactly.

**Final trial,** Lambert material; light theme without shade, dark theme at 75% on the rim:

| | Ink | Class 1 | Class 2 | Class 3 |
| --- | --- | --- | --- | --- |
| Light, on the whole sphere `#f2f1ec` | 14.9 | 3.4 | 4.6 | 3.3 |
| Dark, at the centre `#202024` | 13.8 | 4.2 | 3.3 | 4.8 |
| Dark, on the rim `#1b1b1e` | 14.6 | 4.4 | 3.5 | 5.0 |

The light sphere therefore looks like a flat disc until it turns. Its roundness shows in how the lines curve and slide over it, not in light and shade. If that turns out to be too little, there are two ways out, both for M4: a rim lighter than the surface, toward the background, which raises the contrast instead of lowering it; or darker class colours for the light theme, to be checked again for colour blindness.

## Decisions for M4

1. **React Three Fiber and three.js for the sphere,** in a file of their own, loaded by the lessons that use it.
2. **`flat` on every canvas,** and the palette's hex colours straight to the materials.
3. **Lambert materials, and shade only in the dark theme,** at most 25% darker at the rim. Both to be recorded in `palette.ts` with the colours.
4. **One gesture:** a vertex within reach is dragged; anywhere else, the sphere turns with the finger.
5. **Frames on demand,** and a drag rebuilds only the lines it changes.

## Limits and what was not tried

- **No finger touched the phone.** Swipes injected by `adb` are straight and even, while a real finger trembles, rests and slips. Smoothness should hold, since it does not depend on the path. But how easy it is to catch a vertex, and to turn the sphere without catching one, needs a person: the maintainer, at the next chance.
- **One phone,** recent and mid-range. No older or cheaper phone was tried. The time spent drawing each frame was not measured apart from the display's interval, so the margin left is not known.
- **Not tried:** two fingers (pinch to zoom, turning with two fingers), iPhone and Safari, a tablet held sideways, keyboard use of the 3D figure, battery and heat over a long lesson.
- **The labels** over the canvas are HTML: sharp and readable by screen readers, but placed by hand each frame. When a side is seen edge-on, or two vertices are close together, they overlap; this was not handled.

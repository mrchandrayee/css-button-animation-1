# CSS Button Animation

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-blue?style=for-the-badge&logo=github)](https://mrchandrayee.github.io/css-button-animation-1/)
[![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org) [![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org) [![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](./LICENSE)

Responsive, runnable recreation of the 24.6-second screen recording.

## Five effects shown in the source video

1. **Ripple Effect** — green circular button; grows a translucent circular layer on hover.
2. **Rotating Border** — multicolor conic-gradient ring rotates continuously around the dark circular button.
3. **Pulse Ring** — red circular button emits an expanding pulse ring on hover.
4. **Floating Bubble** — blue circular button rises by 12px and gains a soft blue shadow.
5. **Neon Glow** — dark circular button with a teal outline gains a bright cyan multi-layer glow on hover.

## CSS declarations visible in the recording

The following rules and values have been transcribed from the on-screen code:

```css
.ripple {
  background: #22c55e;
}

.ripple::before {
  content: "";
  width: 0;
  height: 0;
  border-radius: 50%;
  transition: .6s;
}

.ripple:hover::before {
  width: 250px;
  height: 250px;
}

.rotate-wrap::before {
  background: conic-gradient(
    #00e5ff, #ff00aa, #00ff88, #ffaa00
  );
  animation: spin 3s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

.pulse:hover {
  animation: pulseRing 1.4s infinite;
}

@keyframes pulseRing {
  70% {
    box-shadow: 0 0 0 30px transparent;
  }
}

.float:hover {
  transform: translateY(-12px);
  box-shadow: 0 15px 30px rgba(59,130,246,.5);
}

.glow:hover {
  box-shadow:
    0 0 10px #00ffcc,
    0 0 25px #00ffcc,
    0 0 50px #00ffcc,
    0 0 80px #00ffcc;
}
```

The recording does not show the full original HTML or all supporting CSS declarations. Positioning, pseudo-element placement, keyframe start/end states, card layout, and responsive styling have been completed to make all five examples run independently. The displayed source snippets preserve the visible values.

## Run locally

1. Extract the ZIP.
2. Open `index.html` in Chrome, Firefox, Safari, or Edge.
3. Hover each circular button to see its effect.
4. On a touchscreen, tap a button to focus and preview the hover state.

No npm installation, framework, build step, or internet connection is required.

## Files

- `index.html` — page and five demo cards
- `style.css` — layout and complete CSS animations
- `script.js` — touch-friendly focus handling
- `README.md` — setup and source transcription notes

## 👨‍💻 Author

**mrchandrayee** · [GitHub](https://github.com/mrchandrayee)

## 📄 License

[MIT License](./LICENSE)

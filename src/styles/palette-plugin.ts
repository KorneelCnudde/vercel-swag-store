import plugin from 'tailwindcss/plugin';
import { palette } from './palette';

/** Declares the palette as CSS variables on :root (`primaryHover` → `--primary-hover`); loaded by globals.css. */
export default plugin(({ addBase }) => {
  addBase({
    ':root': Object.fromEntries(
      Object.entries(palette).map(([name, color]) => [
        `--${name.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`)}`,
        color,
      ]),
    ),
  });
});

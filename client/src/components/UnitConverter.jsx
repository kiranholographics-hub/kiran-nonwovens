import { useState } from 'react';

const num = (v) => {
  const n = parseFloat(v);
  return Number.isFinite(n) && n > 0 ? n : 0;
};
const fmt = (n, d = 0) =>
  n.toLocaleString('en-IN', { minimumFractionDigits: d, maximumFractionDigits: d });

// Exact definitions: 1 oz = 28.349523125 g, 1 yd = 0.9144 m, 1 ft = 0.3048 m,
// 1 lb = 0.45359237 kg. So 1 oz/yd² = 28.349523125 / 0.83612736 g/m².
const G_PER_OZYD2 = 28.349523125 / (0.9144 * 0.9144);
const FT = 0.3048;
const LB = 0.45359237;

const trim = (n, d) => String(Number(n.toFixed(d)));

/**
 * GSM ⇄ oz/yd², and a roll in metric and US units. The two weight fields are
 * linked: typing in either updates the other. Defaults render a worked
 * example in the prerendered HTML.
 */
export default function UnitConverter() {
  const [gsm, setGsm] = useState('200');
  const [oz, setOz] = useState(trim(200 / G_PER_OZYD2, 2));
  const [width, setWidth] = useState('5.2');
  const [length, setLength] = useState('50');

  const onGsm = (v) => {
    setGsm(v);
    const g = num(v);
    setOz(g ? trim(g / G_PER_OZYD2, 2) : '');
  };
  const onOz = (v) => {
    setOz(v);
    const o = num(v);
    setGsm(o ? trim(o * G_PER_OZYD2, 1) : '');
  };

  const g = num(gsm);
  const w = num(width);
  const l = num(length);
  const areaM2 = w * l;
  const areaYd2 = areaM2 / (0.9144 * 0.9144);
  const kg = (g * areaM2) / 1000;

  return (
    <form
      className="roll-calc"
      aria-label="GSM to oz per square yard converter"
      onSubmit={(e) => e.preventDefault()}
    >
      <div className="roll-calc__inputs">
        <label>
          <span>GSM (g/m²)</span>
          <input type="number" inputMode="decimal" min="0" step="any" value={gsm}
            onChange={(e) => onGsm(e.target.value)} />
        </label>
        <label>
          <span>oz/yd² (ounces per square yard)</span>
          <input type="number" inputMode="decimal" min="0" step="any" value={oz}
            onChange={(e) => onOz(e.target.value)} />
        </label>
        <label>
          <span>Roll width (m)</span>
          <input type="number" inputMode="decimal" min="0" step="any" value={width}
            onChange={(e) => setWidth(e.target.value)} />
        </label>
        <label>
          <span>Roll length (m)</span>
          <input type="number" inputMode="decimal" min="0" step="any" value={length}
            onChange={(e) => setLength(e.target.value)} />
        </label>
      </div>

      <dl className="roll-calc__out" aria-live="polite">
        <div>
          <dt>Weight</dt>
          <dd>
            {fmt(g)} GSM = {fmt(g / G_PER_OZYD2, 2)} oz/yd²
          </dd>
        </div>
        <div>
          <dt>Roll width</dt>
          <dd>{fmt(w / FT, 1)} ft</dd>
        </div>
        <div>
          <dt>Roll length</dt>
          <dd>
            {fmt(l / FT)} ft ({fmt(l / 0.9144, 1)} yd)
          </dd>
        </div>
        <div>
          <dt>Roll area</dt>
          <dd>
            {fmt(areaM2, 1)} m² = {fmt(areaYd2, 1)} yd²
          </dd>
        </div>
        <div>
          <dt>Roll weight (fabric only)</dt>
          <dd>
            {fmt(kg, 1)} kg = {fmt(kg / LB, 1)} lb
          </dd>
        </div>
      </dl>
      <p className="roll-calc__note">
        Exact unit conversions: 1 oz/yd² = 33.906 g/m², 1 ft = 0.3048 m, 1 lb =
        0.4536 kg. Weights are nominal, before cores, packaging and the agreed
        tolerance.
      </p>
    </form>
  );
}

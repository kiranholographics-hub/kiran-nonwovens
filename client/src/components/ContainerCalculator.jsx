import { useState } from 'react';

const num = (v) => {
  const n = parseFloat(v);
  return Number.isFinite(n) && n > 0 ? n : 0;
};
const fmt = (n, d = 0) =>
  n.toLocaleString('en-IN', { minimumFractionDigits: d, maximumFractionDigits: d });

// Typical inside dimensions in metres. Real containers vary a little by owner
// and type, so the note under the tool says to check the one you are given.
const CONTAINERS = {
  '20': { label: '20 ft standard', l: 5.9, w: 2.35, h: 2.39 },
  '40': { label: '40 ft standard', l: 12.0, w: 2.35, h: 2.39 },
  '40hc': { label: '40 ft high cube', l: 12.0, w: 2.35, h: 2.69 },
};

/**
 * Container calculator for wide felt and geotextile rolls. A roll is a
 * cylinder as long as the fabric is wide, so it lies along the container.
 * Geometry gives an upper limit by space, the weight limit gives another, and
 * the lower of the two is shown. Defaults render a worked example in the
 * prerendered HTML before any script runs.
 */
export default function ContainerCalculator() {
  const [gsm, setGsm] = useState('200');
  const [width, setWidth] = useState('5.2');
  const [length, setLength] = useState('50');
  const [thick, setThick] = useState('2');
  const [core, setCore] = useState('100');
  const [measured, setMeasured] = useState('');
  const [box, setBox] = useState('20');
  const [limit, setLimit] = useState('20000');

  const c = CONTAINERS[box] || CONTAINERS['20'];
  const g = num(gsm);
  const rollLen = num(width); // the roll is as long as the fabric is wide
  const l = num(length);
  const t = num(thick) / 1000;
  const d = num(core) / 1000;
  const dMeasured = num(measured) / 1000;
  const dCalc = Math.sqrt(d * d + (4 * t * l) / Math.PI);
  const D = dMeasured || dCalc;

  const rollKg = (g * rollLen * l) / 1000;
  const along = rollLen ? Math.floor(c.l / rollLen) : 0;
  const across = D ? Math.floor(c.w / D) : 0;
  const high = D ? Math.floor(c.h / D) : 0;
  const bySpace = along * across * high;
  const lim = num(limit);
  const byWeight = rollKg && lim ? Math.floor(lim / rollKg) : Infinity;
  const rolls = Math.min(bySpace, byWeight);
  const limitedBy =
    !bySpace ? 'the roll does not fit' : byWeight < bySpace ? 'weight' : 'space';
  const loadKg = rolls * rollKg;
  const m2 = rolls * rollLen * l;

  const field = (label, value, set, extra = {}) => (
    <label>
      <span>{label}</span>
      <input
        type="number"
        inputMode="decimal"
        min="0"
        step="any"
        value={value}
        onChange={(e) => set(e.target.value)}
        {...extra}
      />
    </label>
  );

  return (
    <form
      className="roll-calc"
      aria-label="Rolls per container calculator"
      onSubmit={(e) => e.preventDefault()}
    >
      <div className="roll-calc__inputs">
        <label>
          <span>Container</span>
          <select value={box} onChange={(e) => setBox(e.target.value)}>
            {Object.entries(CONTAINERS).map(([k, v]) => (
              <option key={k} value={k}>
                {v.label}
              </option>
            ))}
          </select>
        </label>
        {field('GSM (g/m²)', gsm, setGsm)}
        {field('Fabric width = roll length (m)', width, setWidth)}
        {field('Fabric length on the roll (m)', length, setLength)}
        {field('Fabric thickness (mm)', thick, setThick)}
        {field('Core outer diameter (mm)', core, setCore)}
        {field('Measured roll diameter (mm, optional)', measured, setMeasured, {
          placeholder: 'blank = estimate',
        })}
        {field('Weight limit for the load (kg)', limit, setLimit)}
      </div>

      <dl className="roll-calc__out" aria-live="polite">
        <div>
          <dt>Roll diameter{dMeasured ? ' (measured)' : ' (estimated)'}</dt>
          <dd>{fmt(D * 1000)} mm</dd>
        </div>
        <div>
          <dt>One roll weighs (fabric only)</dt>
          <dd>{fmt(rollKg, 1)} kg</dd>
        </div>
        <div>
          <dt>Along × across × high</dt>
          <dd>
            {along} × {across} × {high}
          </dd>
        </div>
        <div>
          <dt>Rolls by space</dt>
          <dd>{fmt(bySpace)}</dd>
        </div>
        <div>
          <dt>Rolls by weight limit</dt>
          <dd>{Number.isFinite(byWeight) ? fmt(byWeight) : '—'}</dd>
        </div>
        <div>
          <dt>Estimate, limited by {limitedBy}</dt>
          <dd>{fmt(rolls)} rolls</dd>
        </div>
        <div>
          <dt>Fabric weight of that load</dt>
          <dd>{fmt(loadKg)} kg</dd>
        </div>
        <div>
          <dt>Fabric area of that load</dt>
          <dd>{fmt(m2)} m²</dd>
        </div>
      </dl>
      <p className="roll-calc__note">
        An upper limit from geometry and weight, for rolls lying along a{' '}
        {c.label} container (inside about {fmt(c.l, 1)} × {fmt(c.w, 2)} ×{' '}
        {fmt(c.h, 2)} m). Real loads are usually smaller: stacking height,
        bracing, handling space and packaging all take room. Measure the
        diameter on a sample roll, and take the weight limit and the loading
        plan from your freight forwarder.
      </p>
    </form>
  );
}

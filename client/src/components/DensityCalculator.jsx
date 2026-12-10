import { useState } from 'react';

const num = (v) => {
  const n = parseFloat(v);
  return Number.isFinite(n) && n > 0 ? n : 0;
};
const fmt = (n, d = 0) =>
  n.toLocaleString('en-IN', { minimumFractionDigits: d, maximumFractionDigits: d });

// Approximate fibre (solid polymer) densities in kg/m³, the same figures the
// PP vs polyester guide uses.
const FIBRES = {
  pet: { label: 'Polyester (PET)', rho: 1380 },
  pp: { label: 'Polypropylene (PP)', rho: 910 },
};

/**
 * GSM, thickness and density. GSM ÷ thickness in mm gives bulk density in
 * kg/m³ directly; the fibre density then gives the share of the felt that is
 * fibre and the share that is air. Defaults render a worked example in the
 * prerendered HTML.
 */
export default function DensityCalculator() {
  const [gsm, setGsm] = useState('300');
  const [thick, setThick] = useState('3');
  const [fibre, setFibre] = useState('pet');
  const [target, setTarget] = useState('500');

  const g = num(gsm);
  const t = num(thick);
  const f = FIBRES[fibre] || FIBRES.pet;
  const density = t ? g / t : 0; // kg/m³
  const solid = density / f.rho;
  const tg = num(target);
  const thickAtTarget = density ? tg / density : 0;
  const gsmPerMm = density; // the same number, read as GSM per mm

  return (
    <form
      className="roll-calc"
      aria-label="GSM, thickness and density calculator"
      onSubmit={(e) => e.preventDefault()}
    >
      <div className="roll-calc__inputs">
        <label>
          <span>GSM (g/m²)</span>
          <input type="number" inputMode="decimal" min="0" step="any" value={gsm}
            onChange={(e) => setGsm(e.target.value)} />
        </label>
        <label>
          <span>Measured thickness (mm)</span>
          <input type="number" inputMode="decimal" min="0" step="any" value={thick}
            onChange={(e) => setThick(e.target.value)} />
        </label>
        <label>
          <span>Fibre</span>
          <select value={fibre} onChange={(e) => setFibre(e.target.value)}>
            {Object.entries(FIBRES).map(([k, v]) => (
              <option key={k} value={k}>
                {v.label}
              </option>
            ))}
          </select>
        </label>
        <label>
          <span>Other GSM, same density (g/m²)</span>
          <input type="number" inputMode="decimal" min="0" step="any" value={target}
            onChange={(e) => setTarget(e.target.value)} />
        </label>
      </div>

      <dl className="roll-calc__out" aria-live="polite">
        <div>
          <dt>Bulk density</dt>
          <dd>{fmt(density)} kg/m³</dd>
        </div>
        <div>
          <dt>GSM per mm of thickness</dt>
          <dd>{fmt(gsmPerMm)}</dd>
        </div>
        <div>
          <dt>Fibre share of the volume</dt>
          <dd>{fmt(solid * 100, 1)} %</dd>
        </div>
        <div>
          <dt>Air (porosity)</dt>
          <dd>{solid < 1 ? `${fmt((1 - solid) * 100, 1)} %` : 'check inputs'}</dd>
        </div>
        <div>
          <dt>Thickness at the other GSM</dt>
          <dd>{fmt(thickAtTarget, 2)} mm</dd>
        </div>
      </dl>
      <p className="roll-calc__note">
        Arithmetic on your own figures. Thickness depends on the pressure it is
        measured under, so use a thickness taken by a stated method. The last
        figure assumes the same fibre and process keep the density the same; in
        practice heavier felts are often needled denser, so measure a sample.
      </p>
    </form>
  );
}

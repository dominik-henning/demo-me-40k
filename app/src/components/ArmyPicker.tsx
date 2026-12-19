import { armyError, chosenDetachments, FACTIONS, getFaction, maxDp, sumDp, type ArmyChoice } from '../factions';
import type { Points } from '../game/types';

interface Props {
  label: string;
  tone: 'tred' | 'tteal';
  pts: Points;
  value: ArmyChoice;
  onChange: (a: ArmyChoice) => void;
}

/** Fraktion per Dropdown, danach die Kontingente (Detachments) der Fraktion. */
export function ArmyPicker({ label, tone, pts, value, onChange }: Props) {
  const f = getFaction(value.faction);
  const err = armyError(value, pts);
  const toggle = (id: string) => onChange({
    ...value,
    detachments: value.detachments.includes(id) ? value.detachments.filter((x) => x !== id) : [...value.detachments, id],
  });
  return (
    <div className="army">
      <label>
        <b className={tone}>{label}</b>
        <select value={value.faction} onChange={(e) => onChange({ faction: e.target.value, detachments: [] })}>
          <option value="">Andere Fraktion (nur allgemeine Stratagems)</option>
          {FACTIONS.map((x) => <option key={x.id} value={x.id}>{x.name}</option>)}
        </select>
      </label>
      {f && (
        <fieldset>
          <legend>Welche Kontingente (Detachments)? <b>{sumDp(value)} / {chosenDetachments(value)[0]?.dp === 3 ? 3 : maxDp(pts)} DP</b></legend>
          <div className="dets">
            {f.detachments.map((d) => {
              const on = value.detachments.includes(d.id);
              const why = on ? '' : armyError({ ...value, detachments: [...value.detachments, d.id] }, pts);
              const blocked = !!why;
              return (
                <label key={d.id} className={`det ${on ? 'on' : ''} ${blocked ? 'off' : ''}`}>
                  <input type="checkbox" checked={on} disabled={blocked} onChange={() => toggle(d.id)} />
                  <span>{d.name}<small>{d.dp} DP · {d.stratagems.length} Stratagems{d.unique ? ` · ${d.unique}` : ''}{d.boost && ` · stärkt ${f.army?.timed.rules.find((r) => r.id === d.boost?.rule)?.name}`}{why && <><br />{why}</>}</small></span>
                </label>
              );
            })}
          </div>
          {err && <p className="small warn">{err}</p>}
        </fieldset>
      )}
    </div>
  );
}

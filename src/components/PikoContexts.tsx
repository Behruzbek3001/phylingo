import { PikoSpeaker } from './PikoCaption';
import { usePikoLook } from './pikoPoses';
import { useT } from '../i18n';
import { MathText } from './MathText';

/** Friends: Piko with two flags explains the shared streak (the friend controls stay the focus). */
export function FriendsPiko() {
  const t = useT();
  const look = usePikoLook('friends');
  return <PikoSpeaker id="friends:streak" mood={look.mood} pose={look.pose} size={56} compact text={t('A shared streak grows only on days when both of you finish your own lesson.')} />;
}

/** Battles: Piko with a stopwatch introduces the round. */
export function BattlePiko() {
  const t = useT();
  const look = usePikoLook('battle');
  return <PikoSpeaker id="battle:intro" mood={look.mood} pose={look.pose} size={56} compact text={t('Race the clock. The higher score wins; an equal score is a draw.')} />;
}

/** Olympiad: a quiet coach with a notebook. Only shown after the student asks for a hint. */
export function OlympiadCoach({ id, hint, earlier }: { id: string; hint: string; earlier: string[] }) {
  const look = usePikoLook('olympiad');
  return (
    <div className="oly-hints">
      {earlier.map((h, i) => (
        <p key={i} className="small muted oly-earlier-hint">
          <MathText text={h} />
        </p>
      ))}
      <PikoSpeaker id={id} mood={look.mood} pose={look.pose} size={52} text={hint} />
    </div>
  );
}

/** Lab: before a run Piko leans in (goggles / measuring tool) and asks for a prediction; after a run, points to the result. */
export function LabPiko({ id, stage, text }: { id: string; stage: 'before' | 'after'; text: string }) {
  const before = usePikoLook('lab');
  const after = usePikoLook('labResult');
  const look = stage === 'before' ? before : after;
  return <PikoSpeaker id={id} mood={look.mood} pose={look.pose} size={60} text={text} />;
}

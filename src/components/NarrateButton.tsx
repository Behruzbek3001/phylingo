import { PikoSpeaker } from './PikoCaption';
import type { PikoPose } from './Piko';

/**
 * "Listen" for a piece of lesson text that is already on screen (v7: Piko's face beside the
 * explanation, the caption bubble shows the sentence being spoken, the mouth moves with it). Never
 * plays by itself; Guided mode plays the same `id` when it is one of the guided lines.
 */
export function NarrateButton({ id, parts, pose = 'point', showAvailability }: { id: string; parts: string[]; pose?: PikoPose; showAvailability?: boolean }) {
  return <PikoSpeaker id={id} lines={parts} compact size={44} mood="encouraging" pose={pose} className="narrate" showAvailability={showAvailability} />;
}

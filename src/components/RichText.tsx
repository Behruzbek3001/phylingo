import { MathText } from './MathText';

/** Renders text where **double asterisks** mark key terms; formula notation (x_final, m^2) is typeset. */
export function RichText({ text }: { text: string }) {
  return <MathText text={text} />;
}

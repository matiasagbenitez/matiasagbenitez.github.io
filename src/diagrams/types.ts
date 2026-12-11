/** A sequence diagram: lanes side by side and the messages between them, played step by step. */
export interface SequenceLane {
  id: string;
  label: string;
  sub?: string;
}

export type SequenceStep =
  | {
      kind?: 'message';
      from: string;
      /** Same as `from` for a step the lane runs on itself. */
      to: string;
      label: string;
      caption: string;
      /** Side of the lane where a self step draws its loop and label. */
      side?: 'left' | 'right';
      /** Marks an attack or failure path, drawn in red. */
      alert?: boolean;
    }
  | { kind: 'divider'; label: string; caption: string };

export interface SequenceSpec {
  title: string;
  lanes: SequenceLane[];
  steps: SequenceStep[];
}

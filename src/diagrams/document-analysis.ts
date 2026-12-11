import type { Lang } from '../i18n';
import type { SequenceSpec } from './types';

export const documentAnalysis: Record<Lang, SequenceSpec> = {
  es: {
    title: 'Lectura por archivo con LLMs y veredicto compuesto con reglas deterministas',
    lanes: [
      { id: 'person', label: 'Persona', sub: 'carga archivos' },
      { id: 'platform', label: 'Plataforma', sub: 'cola y huellas' },
      { id: 'llm', label: 'LLM', sub: 'lectura' },
      { id: 'rules', label: 'Reglas', sub: 'deterministas' },
      { id: 'engine', label: 'Motor', sub: 'automatizaciones' },
    ],
    steps: [
      {
        kind: 'divider',
        label: 'carga y debounce',
        caption: 'La documentación llega en tandas, y el análisis espera a que la carga termine.',
      },
      {
        from: 'person',
        to: 'platform',
        label: 'sube 3 archivos',
        caption: 'Una persona sube documentación, a veces en varias tandas seguidas.',
      },
      {
        from: 'platform',
        to: 'platform',
        label: 'debounce: reencola, no descarta',
        caption: 'Si llegan más archivos mientras espera, el análisis se reencola en lugar de descartarse. Ninguna carga queda sin analizar.',
      },
      {
        from: 'platform',
        to: 'platform',
        label: 'huella(archivos + requisitos)',
        caption: 'Calcula una huella de los archivos y de los requisitos. Si nada cambió desde el último análisis, no se vuelve a llamar al modelo.',
      },
      {
        kind: 'divider',
        label: 'lectura por archivo',
        caption: 'El modelo lee y describe. No decide si la documentación alcanza.',
      },
      {
        from: 'platform',
        to: 'llm',
        label: 'lee archivo 1',
        caption: 'Cada archivo se lee por separado: el modelo dice qué documento es y extrae sus datos.',
      },
      {
        from: 'llm',
        to: 'platform',
        label: '{ tipo, datos } validado',
        caption: 'La respuesta es estructurada y se valida contra un esquema antes de usarla.',
      },
      {
        from: 'platform',
        to: 'llm',
        label: 'lee archivos 2 y 3',
        caption: 'Se repite por archivo. Cada lectura se guarda por huella, así que no se paga dos veces.',
      },
      {
        from: 'llm',
        to: 'platform',
        label: '{ tipo, datos } × 2',
        caption: 'Con todas las lecturas listas, empieza la parte determinista.',
      },
      {
        kind: 'divider',
        label: 'veredicto determinista',
        caption: 'El veredicto lo compone el sistema con reglas explícitas, no el modelo.',
      },
      {
        from: 'platform',
        to: 'rules',
        label: 'lecturas + requisitos',
        caption: 'Las reglas reciben qué se leyó y qué se pidió.',
      },
      {
        from: 'rules',
        to: 'rules',
        side: 'left',
        label: 'ignora archivos previos a un re-pedido',
        caption: 'Por ejemplo, si un documento se volvió a pedir, los archivos subidos antes de ese pedido dejan de contar.',
      },
      {
        from: 'rules',
        to: 'platform',
        label: 'cumple 2 · falta 1 · por qué',
        caption: 'El resultado es explicable y auditable: qué se cumplió, qué falta y por qué.',
      },
      {
        from: 'platform',
        to: 'person',
        label: 'cierra lo cumplido · pide lo que falta',
        caption: 'Los pedidos cumplidos se cierran solos, y la notificación pide solo lo que falta.',
      },
      {
        kind: 'divider',
        label: 'el análisis no cambia estados',
        caption: 'El análisis informa. Qué hacer con el resultado lo decide otra pieza.',
      },
      {
        from: 'platform',
        to: 'engine',
        label: 'hecho: documentación.analizada',
        caption: 'El análisis publica un hecho en lugar de cambiar el estado por su cuenta.',
      },
      {
        from: 'engine',
        to: 'engine',
        side: 'left',
        label: 'regla configurable · sombra o vivo',
        caption: 'Una regla del motor de automatizaciones decide qué hacer, y se puede probar en sombra antes de activarla.',
      },
    ],
  },
  en: {
    title: 'Per-file reading with LLMs and a verdict composed with deterministic rules',
    lanes: [
      { id: 'person', label: 'Person', sub: 'uploads files' },
      { id: 'platform', label: 'Platform', sub: 'queue & fingerprints' },
      { id: 'llm', label: 'LLM', sub: 'reading' },
      { id: 'rules', label: 'Rules', sub: 'deterministic' },
      { id: 'engine', label: 'Engine', sub: 'automations' },
    ],
    steps: [
      {
        kind: 'divider',
        label: 'upload and debounce',
        caption: 'Documents arrive in batches, and the analysis waits for the upload to settle.',
      },
      {
        from: 'person',
        to: 'platform',
        label: 'uploads 3 files',
        caption: 'Someone uploads documents, sometimes in several batches in a row.',
      },
      {
        from: 'platform',
        to: 'platform',
        label: 'debounce: re-enqueue, never drop',
        caption: 'If more files arrive while it waits, the analysis is re-enqueued instead of dropped. No upload is left unanalyzed.',
      },
      {
        from: 'platform',
        to: 'platform',
        label: 'fingerprint(files + requirements)',
        caption: 'It fingerprints the files and the requirements. If nothing changed since the last analysis, the model is not called again.',
      },
      {
        kind: 'divider',
        label: 'per-file reading',
        caption: 'The model reads and describes. It does not decide whether the documents are enough.',
      },
      {
        from: 'platform',
        to: 'llm',
        label: 'read file 1',
        caption: 'Each file is read on its own: the model says what document it is and extracts its data.',
      },
      {
        from: 'llm',
        to: 'platform',
        label: '{ type, data } validated',
        caption: 'The response is structured and validated against a schema before it is used.',
      },
      {
        from: 'platform',
        to: 'llm',
        label: 'read files 2 and 3',
        caption: 'This repeats per file. Each reading is stored by fingerprint, so it is never paid for twice.',
      },
      {
        from: 'llm',
        to: 'platform',
        label: '{ type, data } × 2',
        caption: 'With every reading in place, the deterministic part begins.',
      },
      {
        kind: 'divider',
        label: 'deterministic verdict',
        caption: 'The system composes the verdict with explicit rules, not the model.',
      },
      {
        from: 'platform',
        to: 'rules',
        label: 'readings + requirements',
        caption: 'The rules receive what was read and what was requested.',
      },
      {
        from: 'rules',
        to: 'rules',
        side: 'left',
        label: 'ignores files before a re-request',
        caption: 'For example, when a document is requested again, files uploaded before that request stop counting.',
      },
      {
        from: 'rules',
        to: 'platform',
        label: '2 met · 1 missing · why',
        caption: 'The result is explainable and auditable: what was met, what is missing and why.',
      },
      {
        from: 'platform',
        to: 'person',
        label: 'closes what is met · asks for the rest',
        caption: 'Fulfilled requests close on their own, and the notification only asks for what is missing.',
      },
      {
        kind: 'divider',
        label: 'the analysis changes no state',
        caption: 'The analysis reports. Another piece decides what to do with the result.',
      },
      {
        from: 'platform',
        to: 'engine',
        label: 'fact: documents.analyzed',
        caption: 'The analysis publishes a fact instead of changing state on its own.',
      },
      {
        from: 'engine',
        to: 'engine',
        side: 'left',
        label: 'configurable rule · shadow or live',
        caption: 'A rule in the automation engine decides what to do, and it can be tested in shadow mode before going live.',
      },
    ],
  },
};

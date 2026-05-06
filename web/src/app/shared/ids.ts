export type UUID = string;


/* Acorta UUID para mostrar en tablas/listas */
export function shortUuid(
  id: UUID | null | undefined,
  len = 8
): string {

  if (!id) return '—';

  return id.length > len
    ? `${id.slice(0, len)}...`
    : id;
}


/* Valida formato UUID */
export function isUuid(value: string): boolean {
  return /^[0-9a-fA-F-]{36}$/.test(value);
}
/**
 * Espejo del enum `ESex` de la API (`neuro-screen/src/shared/enums/sex.enum`).
 *
 * El valor string es EXACTAMENTE lo que viaja por el cable: la API valida
 * con `@IsEnum(ESex)` contra su propio enum, así que cualquier diferencia de
 * casing o de valor produce un 400. Los labels legibles de la UI viven en
 * `src/constants/demographics.constant.ts` para no contaminar el contrato.
 */
export enum ESex {
  MASCULINO = 'Masculino',
  FEMENINO = 'Femenino',
  OTRO = 'Otros',
  PREFIERO_NO_DECIRLO = 'Prefiero no decirlo',
}

/**
 * Espejo del enum `ESexualOrientation` de la API
 * (`neuro-screen/src/shared/enums/sexual-orientation.enum`).
 *
 * Ver `sex.enum.ts`: el valor string es el contrato de la API. Los labels
 * legibles de la UI viven en `src/constants/demographics.constant.ts`.
 */
export enum ESexualOrientation {
  HETEROSEXUAL = 'Heterosexual',
  HOMOSEXUAL = 'Homosexual',
  BISEXUAL = 'Bisexual',
  PANSEXUAL = 'Pansexual',
  ASEXUAL = 'Asexual',
  OTRO = 'Otro',
  PREFIERO_NO_DECIRLO = 'Prefiero no decirlo',
}

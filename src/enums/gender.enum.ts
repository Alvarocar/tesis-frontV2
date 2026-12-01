/**
 * Espejo del enum `EGender` de la API (`neuro-screen/src/shared/enums/gender.enum`).
 *
 * Ver `sex.enum.ts`: el valor string es el contrato de la API. Los labels
 * legibles de la UI viven en `src/constants/demographics.constant.ts`.
 */
export enum EGender {
  HOMBRE = 'Hombre',
  MUJER = 'Mujer',
  TRANSGENERO = 'Transgénero',
  OTRO = 'Otro',
  PREFIERO_NO_DECIRLO = 'Prefiero no decirlo',
}

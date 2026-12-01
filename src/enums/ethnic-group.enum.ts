/**
 * Espejo del enum `EEthnicGroup` de la API
 * (`neuro-screen/src/shared/enums/ethnic-group.enum`).
 *
 * Ver `sex.enum.ts`: el valor string es el contrato de la API. Los labels
 * legibles de la UI viven en `src/constants/demographics.constant.ts`.
 */
export enum EEthnicGroup {
  INDIGENA = 'Indígena',
  AFRODESCENDIENTE =
    'Afrodescendiente (Negro(a), afrocolombiano(a), afrodescendiente o mulato(a))',
  RAIZAL = 'Raizal',
  PALENQUERO = 'Palenquero',
  ROM_O_GITANO = 'Rom o Gitano',
  NINGUNO = 'Ninguno',
  PREFIERO_NO_DECIRLO = 'Prefiero no decirlo',
}

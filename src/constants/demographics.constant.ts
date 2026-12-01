import { ESex } from "@app/enums/sex.enum";
import { EGender } from "@app/enums/gender.enum";
import { ESexualOrientation } from "@app/enums/sexual-orientation.enum";
import { EEthnicGroup } from "@app/enums/ethnic-group.enum";

/**
 * Opción de un campo demográfico (Sexo, Género, Orientación sexual, Grupo étnico).
 *
 * `value` es el valor CANÓNICO que viaja a la API; `label` es el texto que ve
 * el usuario. Son cosas distintas: la API valida contra
 * `neuro-screen/src/shared/enums/*` y el texto mostrado puede ser más amigable
 * ("Afrodescendiente" vs el valor largo que exige la API).
 */
export type TDemographicOption<T extends string = string> = {
  value: T;
  label: string;
};

export type TDemographicField =
  | "sex"
  | "genre"
  | "sexualOrientation"
  | "ethnicGroup";

/** Campo -> enum canónico con el que valida la API. */
export type TDemographicFieldMap = {
  sex: ESex;
  genre: EGender;
  sexualOrientation: ESexualOrientation;
  ethnicGroup: EEthnicGroup;
};

export const SEX_OPTIONS: readonly TDemographicOption<ESex>[] = [
  { value: ESex.MASCULINO, label: "Masculino" },
  { value: ESex.FEMENINO, label: "Femenino" },
  { value: ESex.OTRO, label: "Otros" },
  { value: ESex.PREFIERO_NO_DECIRLO, label: "Prefiero no decirlo" },
];

export const GENDER_OPTIONS: readonly TDemographicOption<EGender>[] = [
  { value: EGender.HOMBRE, label: "Hombre" },
  { value: EGender.MUJER, label: "Mujer" },
  { value: EGender.TRANSGENERO, label: "Transgénero" },
  { value: EGender.OTRO, label: "Otro" },
  { value: EGender.PREFIERO_NO_DECIRLO, label: "Prefiero no decirlo" },
];

export const ORIENTATION_OPTIONS: readonly TDemographicOption<ESexualOrientation>[] =
  [
    { value: ESexualOrientation.HETEROSEXUAL, label: "Heterosexual" },
    { value: ESexualOrientation.HOMOSEXUAL, label: "Homosexual" },
    { value: ESexualOrientation.BISEXUAL, label: "Bisexual" },
    { value: ESexualOrientation.PANSEXUAL, label: "Pansexual" },
    { value: ESexualOrientation.ASEXUAL, label: "Asexual" },
    { value: ESexualOrientation.OTRO, label: "Otro" },
    {
      value: ESexualOrientation.PREFIERO_NO_DECIRLO,
      label: "Prefiero no decirlo",
    },
  ];

export const ETHNIC_OPTIONS: readonly TDemographicOption<EEthnicGroup>[] = [
  { value: EEthnicGroup.INDIGENA, label: "Indígena" },
  { value: EEthnicGroup.AFRODESCENDIENTE, label: "Afrodescendiente" },
  { value: EEthnicGroup.RAIZAL, label: "Raizal" },
  { value: EEthnicGroup.PALENQUERO, label: "Palenquero" },
  { value: EEthnicGroup.ROM_O_GITANO, label: "Rom o Gitano" },
  { value: EEthnicGroup.NINGUNO, label: "Ninguno" },
  { value: EEthnicGroup.PREFIERO_NO_DECIRLO, label: "Prefiero no decirlo" },
];

/**
 * Clave de lookup: sin tildes, en mayúsculas y con los espacios como `_`.
 * Así "Prefiero no decirlo", "PREFIERO_NO_DECIRLO" y "preFIERO no deCIRLO"
 * caen en la misma clave.
 */
const toKey = (value: string): string =>
  value
    .trim()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toUpperCase()
    .replace(/[^A-Z0-9]+/g, "_");

/**
 * Alias de valores que la API no contempla pero que existieron en el frontend
 * o en filas viejas de la base. Se colapsan al canónico equivalente, que es
 * la misma equivalencia que aplica la migración
 * `NormalizeApplicantDemographics` del backend.
 */
const LEGACY_ALIASES: Record<TDemographicField, Record<string, string>> = {
  sex: {
    INTERSEXUAL: ESex.OTRO,
    OTRO: ESex.OTRO,
  },
  genre: {
    MUJER_TRANS: EGender.TRANSGENERO,
    HOMBRE_TRANS: EGender.TRANSGENERO,
    NO_BINARIO: EGender.OTRO,
    NINGUNO: EGender.OTRO,
  },
  sexualOrientation: {},
  ethnicGroup: {
    AFRODESCENDIENTE: EEthnicGroup.AFRODESCENDIENTE,
  },
};

const CONFIGS: Record<TDemographicField, readonly TDemographicOption[]> = {
  sex: SEX_OPTIONS,
  genre: GENDER_OPTIONS,
  sexualOrientation: ORIENTATION_OPTIONS,
  ethnicGroup: ETHNIC_OPTIONS,
};

/**
 * Convierte cualquier valor entrante (canónico de la API o legacy) al valor
 * canónico del campo. Devuelve `null` si el valor no existe, para que la API
 * nunca reciba un enum inválido (eso es un 400 directo).
 */
export const normalizeDemographic = <F extends TDemographicField>(
  field: F,
  value: string | null | undefined,
): TDemographicFieldMap[F] | null => {
  if (!value) return null;

  const key = toKey(value);
  const canonical = CONFIGS[field].find(
    (option) => toKey(option.value) === key,
  );
  if (canonical) return canonical.value as TDemographicFieldMap[F];

  const alias = LEGACY_ALIASES[field][key];
  return alias ? (alias as TDemographicFieldMap[F]) : null;
};

/**
 * Texto legible de un valor demográfico. Sirve para las vistas de solo
 * lectura (ej. la hoja de vida que ve el reclutador) donde el valor crudo
 * ya no es algo que se pueda mostrar tal cual.
 */
export const demographicLabel = (
  field: TDemographicField,
  value: string | null | undefined,
): string => {
  if (!value) return "";

  const canonical = normalizeDemographic(field, value);
  if (!canonical) return value;

  const option = CONFIGS[field].find((item) => item.value === canonical);
  return option?.label ?? canonical;
};

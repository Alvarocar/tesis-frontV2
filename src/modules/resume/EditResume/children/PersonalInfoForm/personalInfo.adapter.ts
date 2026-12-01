import { formatDate } from '@app/util/date/dateParser.util';
import { ESex } from '@app/enums/sex.enum';
import { EGender } from '@app/enums/gender.enum';
import { ESexualOrientation } from '@app/enums/sexual-orientation.enum';
import { EEthnicGroup } from '@app/enums/ethnic-group.enum';
import { normalizeDemographic } from '@app/constants/demographics.constant';
import type { PersonalInfoFormData } from './usePersonalInfoFormData';

export type UpdateApplicantPayload = {
  firstName: string;
  lastName: string;
  identification: string;
  phoneNumber: string;
  birthDate: string;
  direction: string;
  countryOfBirthId?: number | null;
  departmentOfBirthId?: number | null;
  cityOfBirthId?: number | null;
  countryOfResidenceId?: number | null;
  departmentOfResidenceId?: number | null;
  cityOfResidenceId?: number | null;
  sex?: ESex | null;
  genre?: EGender | null;
  sexualOrientation?: ESexualOrientation | null;
  ethnicGroup?: EEthnicGroup | null;
  salaryAspiration?: number | null;
};

export const toApplicantPersonalInfoPayload = (
  data: PersonalInfoFormData,
): UpdateApplicantPayload => ({
  firstName: data.firstName,
  lastName: data.lastName,
  identification: data.identification,
  phoneNumber: data.phoneNumber,
  birthDate: formatDate(data.birthDate)!,
  direction: data.direction,
  countryOfBirthId: data.countryOfBirth?.id ?? null,
  departmentOfBirthId: data.departmentOfBirth?.id ?? null,
  cityOfBirthId: data.cityOfBirth?.id ?? null,
  countryOfResidenceId: data.countryOfResidence?.id ?? null,
  departmentOfResidenceId: data.departmentOfResidence?.id ?? null,
  cityOfResidenceId: data.cityOfResidence?.id ?? null,
  // Se normaliza en la frontera: la API valida con `@IsEnum` contra los enums
  // de `neuro-screen`, así que solo puede recibir el valor canónico.
  sex: normalizeDemographic('sex', data.sex ?? null),
  genre: normalizeDemographic('genre', data.genre ?? null),
  sexualOrientation: normalizeDemographic(
    'sexualOrientation',
    data.sexualOrientation ?? null,
  ),
  ethnicGroup: normalizeDemographic(
    'ethnicGroup',
    data.ethnicGroup ?? null,
  ),
  salaryAspiration: data.salaryAspiration ?? null,
});

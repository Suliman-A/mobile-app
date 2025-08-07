import civilStatuses from './civil_statuses.json';
import genders from './genders.json';
import idTypes from './id_types.json';
import nationalities from './nationalities.json';
import occupations from './occupations.json';
import sourceOfFunds from './source_of_funds.json';

// Utility function to format options for RoundedField.Choose
export const formatOptions = (
  data: any[],
  labelKey: string,
  valueKey: string,
) => {
  return data.map((item, index) => ({
    label: item[labelKey],
    value: item[valueKey],
    key: item.id || index,
  }));
};

// Primary ID types only
export const primaryIdOptions = formatOptions(
  idTypes.primary_id,
  'IDType',
  'IDCode',
);

// Nationalities
export const nationalityOptions = formatOptions(
  nationalities,
  'Country',
  'CCode',
);

// Civil statuses
export const civilStatusOptions = formatOptions(
  civilStatuses,
  'STDescription',
  'STCode',
);

// Genders
export const genderOptions = formatOptions(genders, 'STDescription', 'STCode');

// Occupations
export const occupationOptions = formatOptions(
  occupations,
  'Occupation',
  'OccupationCode',
);

// Source of funds
export const sourceOfFundsOptions = formatOptions(
  sourceOfFunds,
  'SourceOfFunds',
  'SourceOfFundsCode',
);

export {
  idTypes,
  nationalities,
  civilStatuses,
  genders,
  occupations,
  sourceOfFunds,
};

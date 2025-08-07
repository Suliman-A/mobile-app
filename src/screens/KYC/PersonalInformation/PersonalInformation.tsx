import { yupResolver } from '@hookform/resolvers/yup';
// import { NavigationProp, useNavigation } from '@react-navigation/native';
import React, { useState } from 'react';
import { useForm, Resolver } from 'react-hook-form';
import { StyleSheet } from 'react-native';
import * as yup from 'yup';

import { Button, Screen, Text } from '@/components/atoms';
import { RoundedField } from '@/components/atoms/RoundedField/RoundedField';
import {
  nationalityOptions,
  civilStatusOptions,
  genderOptions,
  occupationOptions,
  sourceOfFundsOptions,
} from '@/data/options';
// import { AppStackParamList } from '@/navigators/AppNavigator';
import { spacing } from '@/theme';

type FormData = {
  firstName: string;
  middleName?: string;
  lastName: string;
  birthDate: string;
  placeOfBirth: string;
  phoneNumber?: string;
  nationality: string;
  civilStatus: string;
  gender: string;
  occupation: string;
  sourceOfFunds: string;
};

const PersonalInformationSchema = yup.object().shape({
  firstName: yup.string().required('First name is required'),
  middleName: yup.string(),
  lastName: yup.string().required('Last name is required'),
  birthDate: yup.string().required('Birth date is required'),
  placeOfBirth: yup.string().required('Place of birth is required'),
  phoneNumber: yup.string(),
  nationality: yup.string().required('Nationality is required'),
  civilStatus: yup.string().required('Civil status is required'),
  gender: yup.string().required('Gender is required'),
  occupation: yup.string().required('Occupation is required'),
  sourceOfFunds: yup.string().required('Source of funds is required'),
});

const PersonalInformation = () => {
  const [isLoading, setIsLoading] = useState(false);
  // const navigation = useNavigation<NavigationProp<AppStackParamList>>();

  const { control, handleSubmit } = useForm<FormData>({
    defaultValues: {
      firstName: '',
      middleName: '',
      lastName: '',
      birthDate: '',
      placeOfBirth: '',
      phoneNumber: '',
      nationality: '',
      civilStatus: '',
      gender: '',
      occupation: '',
      sourceOfFunds: '',
    },
    resolver: yupResolver(PersonalInformationSchema) as Resolver<FormData>,
  });

  const onSubmit = async (data: FormData) => {
    setIsLoading(true);
    try {
      // Handle form submission here
      console.log('Personal Information data:', data);
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));
      // Navigate to next step
    } catch (error) {
      console.error('Error saving personal information:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Screen preset="scroll" contentContainerStyle={styles.container}>
      <Text text="Create an account" weight="bold" style={styles.header} />

      <Text text="Personal Information" weight="bold" style={styles.title} />
      <Text
        text="Please enter your information as per your ID. Details should match your ID information."
        style={styles.subtitle}
      />

      <RoundedField.Text
        control={control}
        name="firstName"
        labelTx="kyc.firstName"
        placeholderTx="kyc.firstNamePlaceholder"
      />

      <RoundedField.Text
        control={control}
        name="middleName"
        labelTx="kyc.middleName"
        placeholderTx="kyc.middleNamePlaceholder"
      />

      <RoundedField.Text
        control={control}
        name="lastName"
        labelTx="kyc.lastName"
        placeholderTx="kyc.lastNamePlaceholder"
      />

      <RoundedField.Date
        control={control}
        name="birthDate"
        labelTx="kyc.birthDate"
      />

      <RoundedField.Text
        control={control}
        name="placeOfBirth"
        labelTx="kyc.placeOfBirth"
        placeholderTx="kyc.placeOfBirthPlaceholder"
      />

      <RoundedField.Text
        control={control}
        name="phoneNumber"
        labelTx="kyc.phoneNumber"
        placeholderTx="kyc.phoneNumberPlaceholder"
      />

      <RoundedField.Choose
        control={control}
        name="nationality"
        labelTx="kyc.nationality"
        placeholder="kyc.nationalityPlaceholder"
        options={nationalityOptions}
      />

      <RoundedField.Choose
        control={control}
        name="civilStatus"
        labelTx="kyc.civilStatus"
        placeholder="kyc.civilStatusPlaceholder"
        options={civilStatusOptions}
      />

      <RoundedField.Choose
        control={control}
        name="gender"
        labelTx="kyc.gender"
        placeholder="kyc.genderPlaceholder"
        options={genderOptions}
      />

      <RoundedField.Choose
        control={control}
        name="occupation"
        labelTx="kyc.occupation"
        placeholder="kyc.occupationPlaceholder"
        options={occupationOptions}
      />

      <RoundedField.Choose
        control={control}
        name="sourceOfFunds"
        labelTx="kyc.sourceOfFunds"
        placeholder="kyc.sourceOfFundsPlaceholder"
        options={sourceOfFundsOptions}
      />

      <Button
        tx="common.next"
        mode="contained"
        onPress={handleSubmit(onSubmit)}
        loading={isLoading}
        style={styles.button}
      />
    </Screen>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: spacing.xxl,
    paddingTop: spacing.xxxl,
  },
  header: {
    fontSize: 24,
    lineHeight: 32,
    textAlign: 'center',
    marginBottom: spacing.xs,
  },
  title: {
    fontSize: 20,
    lineHeight: 28,
    textAlign: 'center',
    marginBottom: spacing.sm,
  },
  subtitle: {
    fontSize: 14,
    textAlign: 'center',
    marginBottom: spacing.xl,
    color: '#666666',
  },
  button: {
    marginTop: spacing.lg,
  },
});

export default PersonalInformation;

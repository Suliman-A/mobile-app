import { yupResolver } from '@hookform/resolvers/yup';
import React from 'react';
import { useForm } from 'react-hook-form';
import { StyleSheet } from 'react-native';
import * as yup from 'yup';

import { Text } from '@/components/atoms';
import { Button } from '@/components/atoms';
import { RoundedField } from '@/components/atoms/RoundedField';
import { Screen } from '@/components/atoms/Screen';
import { spacing } from '@/theme/spacing';

const AddressAndContactsSchema = yup.object().shape({
  streetAddress: yup.string().required('Street address is required'),
  province: yup.string().required('Province is required'),
  cityState: yup.string().required('City/State is required'),
  barangay: yup.string().required('Barangay is required'),
  mobileNumber: yup.string().required('Mobile number is required'),
  email: yup
    .string()
    .email('Invalid email format')
    .required('Email is required'),
});

type FormData = yup.InferType<typeof AddressAndContactsSchema>;

const provinceOptions = [
  { label: 'Metro Manila', value: 'Metro Manila', key: 'metro-manila' },
  { label: 'Cebu', value: 'Cebu', key: 'cebu' },
  { label: 'Davao', value: 'Davao', key: 'davao' },
];

const cityStateOptions = [
  { label: 'Quezon City', value: 'Quezon City', key: 'quezon-city' },
  { label: 'Manila', value: 'Manila', key: 'manila' },
  { label: 'Makati', value: 'Makati', key: 'makati' },
];

const barangayOptions = [
  { label: 'Pinaglaban', value: 'Pinaglaban', key: 'pinaglaban' },
  { label: 'San Antonio', value: 'San Antonio', key: 'san-antonio' },
  { label: 'San Jose', value: 'San Jose', key: 'san-jose' },
];

const AddressAndContacts = () => {
  const [isLoading, setIsLoading] = React.useState(false);

  const { control, handleSubmit } = useForm<FormData>({
    resolver: yupResolver(AddressAndContactsSchema) as any,
    defaultValues: {
      streetAddress: '',
      province: '',
      cityState: '',
      barangay: '',
      mobileNumber: '',
      email: '',
    },
  });

  const onSubmit = async (data: FormData) => {
    setIsLoading(true);
    try {
      console.log('Address & Contact Information:', data);
      // Handle form submission
    } catch (error) {
      console.error('Error submitting form:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Screen preset="scroll" contentContainerStyle={styles.container}>
      <Text
        text="Address & Contact Information"
        weight="bold"
        style={styles.header}
      />
      <Text
        text="This is the information you will use to access your account."
        style={styles.subtitle}
      />

      <RoundedField.Text
        labelTx="address.streetAddress"
        name="streetAddress"
        control={control}
      />

      <RoundedField.Choose
        labelTx="address.province"
        name="province"
        control={control}
        options={provinceOptions}
      />

      <RoundedField.Choose
        labelTx="address.cityState"
        name="cityState"
        control={control}
        options={cityStateOptions}
      />

      <RoundedField.Choose
        labelTx="address.barangay"
        name="barangay"
        control={control}
        options={barangayOptions}
      />

      <RoundedField.Text
        labelTx="address.mobileNumber"
        name="mobileNumber"
        control={control}
        keyboardType="phone-pad"
      />

      <RoundedField.Text
        labelTx="address.email"
        name="email"
        control={control}
        keyboardType="email-address"
        autoCapitalize="none"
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
    textAlign: 'center',
    marginBottom: spacing.sm,
  },
  subtitle: {
    textAlign: 'center',
    marginBottom: spacing.xxl,
  },
  button: {
    marginTop: spacing.xl,
  },
});

export default AddressAndContacts;

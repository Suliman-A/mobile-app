import { yupResolver } from '@hookform/resolvers/yup';
import React from 'react';
import { useForm } from 'react-hook-form';
import { StyleSheet, View } from 'react-native';
import * as yup from 'yup';

import { Text } from '@/components/atoms';
import { Button } from '@/components/atoms';
import { ImagePicker } from '@/components/atoms';
import { RoundedField } from '@/components/atoms/RoundedField';
import { Screen } from '@/components/atoms/Screen';
import { primaryIdOptions } from '@/data/options';
import { spacing } from '@/theme/spacing';

const UploadIDSchema = yup.object().shape({
  idType: yup.string().required('ID Type is required'),
  idNumber: yup.string().required('ID Number is required'),
  issuanceDate: yup.string().required('Issuance Date is required'),
  expiryDate: yup.string().required('Expiry Date is required'),
});

type FormData = yup.InferType<typeof UploadIDSchema>;

const UploadIDScreen = () => {
  const [isLoading, setIsLoading] = React.useState(false);
  const [selectedImage, setSelectedImage] = React.useState<string | null>(null);

  const { control, handleSubmit } = useForm<FormData>({
    resolver: yupResolver(UploadIDSchema) as any,
    defaultValues: {
      idType: '',
      idNumber: '',
      issuanceDate: '',
      expiryDate: '',
    },
  });

  const handleImageSelected = (imageUri: string) => {
    setSelectedImage(imageUri);
    console.log('Selected ID image:', imageUri);
  };

  const handleNext = async (data: FormData) => {
    if (!selectedImage) {
      console.log('Please select an ID image first');
      return;
    }

    setIsLoading(true);
    try {
      console.log('Upload ID data:', { ...data, image: selectedImage });
      // Handle form submission
      await new Promise((resolve) => setTimeout(resolve, 1000));
    } catch (error) {
      console.error('Error uploading ID:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Screen preset="scroll" contentContainerStyle={styles.container}>
      <View style={styles.content}>
        <Text
          text="Upload your Primary ID"
          weight="bold"
          style={styles.header}
        />

        <RoundedField.Choose
          labelTx="uploadId.idType"
          name="idType"
          control={control}
          options={primaryIdOptions}
        />

        <RoundedField.Text
          labelTx="uploadId.idNumber"
          name="idNumber"
          control={control}
          placeholderTx="uploadId.idNumberPlaceholder"
        />

        <RoundedField.Date
          labelTx="uploadId.issuanceDate"
          name="issuanceDate"
          control={control}
        />

        <RoundedField.Date
          labelTx="uploadId.expiryDate"
          name="expiryDate"
          control={control}
        />

        <ImagePicker
          onImageSelected={handleImageSelected}
          selectedImage={selectedImage}
        />

        <Button
          tx="common.next"
          mode="contained"
          onPress={handleSubmit(handleNext)}
          loading={isLoading}
          style={styles.button}
          disabled={!selectedImage}
        />
      </View>
    </Screen>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: spacing.xl,
    paddingTop: spacing.xxxl,
  },
  content: {
    flex: 1,
  },
  header: {
    textAlign: 'center',
    marginBottom: spacing.sm,
    fontSize: 24,
  },
  button: {
    marginTop: spacing.xl,
  },
});

export default UploadIDScreen;

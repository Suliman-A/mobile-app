import React, { useState } from 'react';
import { Control, Path, useController } from 'react-hook-form';
import {
  StyleSheet,
  View,
  Modal,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { HelperText, IconButton } from 'react-native-paper';

import { Icon, SvgIcon, SvgIconTypes, Text } from '@/components/atoms';
import { useAppTheme } from '@/hooks/useAppTheme';
import { translate, TxKeyPath } from '@/i18n';
import { spacing } from '@/theme';

import { RoundedField } from '../RoundedField';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type AnyObject = Record<string, any>;

type OptionItem = {
  label: string;
  value: string;
  key: string | number;
};

type OptionModalProps = {
  visible: boolean;
  options: OptionItem[];
  selectedValue: string;
  title: string;
  onClose: () => void;
  onSelectOption: (option: OptionItem) => void;
};

const OptionModal = ({
  visible,
  options,
  selectedValue,
  title,
  onClose,
  onSelectOption,
}: OptionModalProps) => {
  const { colors } = useAppTheme();

  const renderOptionItem = ({ item }: { item: OptionItem }) => (
    <TouchableOpacity
      style={[
        styles.optionItem,
        { borderBottomColor: colors.outline },
        item.value === selectedValue && {
          backgroundColor: colors.surface,
        },
      ]}
      onPress={() => onSelectOption(item)}
    >
      <Text
        text={item.label}
        style={{
          color:
            item.value === selectedValue
              ? colors.onBackground
              : colors.onSurface,
        }}
      />
    </TouchableOpacity>
  );

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={true}
      onRequestClose={onClose}
    >
      <View style={styles.modalOverlay}>
        <View
          style={[styles.modalContent, { backgroundColor: colors.surface }]}
        >
          <View style={styles.modalHeader}>
            <Text text={title} weight="bold" style={styles.modalTitle} />
            <IconButton
              icon="close"
              size={20}
              onPress={onClose}
              iconColor={colors.onSurface}
            />
          </View>

          <FlatList
            data={options}
            keyExtractor={(item) => item.key.toString()}
            renderItem={renderOptionItem}
          />
        </View>
      </View>
    </Modal>
  );
};

type RoundedChooseProps<T extends AnyObject> = {
  labelTx?: TxKeyPath;
  name: Path<T>;
  control: Control<T>;
  disableErrors?: boolean;
  labelMaxWidth?: number;
  options: OptionItem[];
  openCustomChooser?: () => void;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  itemRenderer?: (item: any) => React.ReactNode;
  placeholder?: TxKeyPath;
  icon?: SvgIconTypes;
};

export const RoundedChoose = <T extends AnyObject>({
  labelTx,
  name,
  control,
  disableErrors = false,
  labelMaxWidth,
  options,
  openCustomChooser,
  itemRenderer,
  placeholder,
  icon,
}: RoundedChooseProps<T>) => {
  const [modalVisible, setModalVisible] = useState(false);
  const { field, fieldState } = useController({ control, name });
  const { colors } = useAppTheme();
  const translatedLabel = labelTx ? translate(labelTx) : undefined;
  const isError = !!fieldState.error?.message;

  // Find the selected option to display its label
  const selectedOption = options.find((option) => option.value === field.value);
  const displayValue = selectedOption?.label || null;

  const showDialog = () => {
    if (openCustomChooser) {
      openCustomChooser();
    } else {
      setModalVisible(true);
    }
  };

  const onSelectOption = (option: OptionItem) => {
    field.onChange(option.value);
    setModalVisible(false);
  };

  return (
    <View>
      {translatedLabel && (
        <View
          style={{ width: labelMaxWidth ?? 'auto', marginBottom: spacing.sm }}
        >
          <Text
            text={translatedLabel}
            style={{ color: colors.onBackground }}
            weight={'medium'}
            numberOfLines={1}
          />
        </View>
      )}

      <RoundedField
        onPress={openCustomChooser ?? showDialog}
        color={colors.surface}
        error={isError}
      >
        <View style={styles.content}>
          {icon && <SvgIcon icon={icon} size={24} color={colors.primary} />}

          <View style={styles.textContainer}>
            {displayValue !== null &&
              itemRenderer &&
              itemRenderer(displayValue)}

            {(!itemRenderer || displayValue == null) && (
              <Text
                text={
                  displayValue ||
                  (placeholder === undefined
                    ? translate('common.choose')
                    : translate(placeholder))
                }
                style={{
                  color: isError
                    ? colors.error
                    : displayValue
                      ? colors.onBackground
                      : colors.onBackground,
                }}
              />
            )}
          </View>

          <Icon icon={'caretDown'} size={16} color={colors.onBackground} />
        </View>
      </RoundedField>

      {!disableErrors && (
        <HelperText type="error" style={styles.helperText} visible={isError}>
          {fieldState.error?.message}
        </HelperText>
      )}

      <OptionModal
        visible={modalVisible}
        options={options}
        selectedValue={field.value}
        title={translatedLabel || 'Select Option'}
        onClose={() => setModalVisible(false)}
        onSelectOption={onSelectOption}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  content: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: spacing.md,
    minHeight: 55,
  },
  helperText: {
    margin: 0,
    minHeight: 20,
    padding: 0,
    paddingVertical: 0,
  },
  textContainer: {
    flexGrow: 1,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    width: '90%',
    maxHeight: '70%',
    borderRadius: 12,
    padding: 0,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  modalTitle: {
    fontSize: 18,
  },
  optionItem: {
    padding: spacing.md,
    borderBottomWidth: 1,
  },
});

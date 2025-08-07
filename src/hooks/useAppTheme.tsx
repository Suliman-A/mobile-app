import { useTheme } from 'react-native-paper';

import { AppTheme } from '@/theme/theme.types';

export const useAppTheme = () => useTheme<AppTheme>();

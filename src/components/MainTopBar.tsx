import { useRouter } from 'expo-router';

import { useT } from '@/i18n';
import { Text } from './Text';
import { GearButton, IconButton, TopBar } from './TopBar';

// Gear on the start side, title in the middle, search on the end side.
export function MainTopBar({ title }: { title: string }) {
  const { t } = useT();
  const router = useRouter();
  return (
    <TopBar
      start={<GearButton />}
      title={
        <Text variant="bodyLarge" weight="bold" accessibilityRole="header" numberOfLines={1}>
          {title}
        </Text>
      }
      end={
        <IconButton
          testID="open-search"
          icon="search"
          label={t('search.open')}
          onPress={() => router.push('/search')}
        />
      }
    />
  );
}

import { useRouter } from 'expo-router';

import { useT } from '@/i18n';
import { GearButton, IconButton, TopBar } from './TopBar';

// Gear on the start side, search on the end side. Screens put their own
// large title under the bar.
export function MainTopBar() {
  const { t } = useT();
  const router = useRouter();
  return (
    <TopBar
      start={<GearButton />}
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

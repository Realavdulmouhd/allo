import Constants from 'expo-constants';
import { useRouter } from 'expo-router';
import { Linking, View } from 'react-native';

import { Group } from '@/components/Group';
import { ListRow } from '@/components/ListRow';
import { Ornament } from '@/components/Ornament';
import { SubScreen } from '@/components/SubScreen';
import { Text } from '@/components/Text';
import { REPO_URL } from '@/data/attributions';
import { useT } from '@/i18n';
import { radius, space, useTheme } from '@/theme';

export default function About() {
  const { t } = useT();
  const { colors } = useTheme();
  const router = useRouter();
  const version = Constants.expoConfig?.version ?? '';

  return (
    <SubScreen title={t('rows.about')}>
      <View
        style={{
          backgroundColor: colors.surface,
          borderRadius: radius.lg,
          borderWidth: 1,
          borderColor: colors.border,
          padding: space.lg,
          gap: space.sm,
        }}
      >
        <Text variant="title" weight="bold">
          {t('about.privacy')}
        </Text>
        <Text tone="muted">{t('about.privacyBody')}</Text>
      </View>
      <Group title={t('groups.about')}>
        <ListRow icon="version" label={t('about.version')} value={version} static />
        <ListRow
          icon="licences"
          label={t('about.licences')}
          onPress={() => router.push('/settings/licences')}
        />
        <ListRow
          icon="code"
          label={t('about.repo')}
          value="GitHub"
          onPress={() => void Linking.openURL(REPO_URL)}
        />
      </Group>
      <Ornament width={96} />
      <Text tone="muted" variant="caption">
        {t('home.practiceNote')}
      </Text>
    </SubScreen>
  );
}

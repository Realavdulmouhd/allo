import Constants from 'expo-constants';
import { useRouter } from 'expo-router';
import { Linking } from 'react-native';

import { Group } from '@/components/Group';
import { ListRow } from '@/components/ListRow';
import { SubScreen } from '@/components/SubScreen';
import { REPO_URL } from '@/data/attributions';
import { reciterById } from '@/data/reciters';
import { useT } from '@/i18n';
import { LANGUAGE_NAMES } from '@/i18n/languages';
import { useSettings } from '@/lib/settings';

export default function Settings() {
  const { t, language } = useT();
  const router = useRouter();
  const s = useSettings((st) => st);
  const reciter = reciterById(s.reciter);
  const soon = t('coming.eyebrow');

  return (
    <SubScreen title={t('settings.title')} large>
      <Group title={t('groups.recitation')}>
        <ListRow
          testID="row-feedback"
          icon="feedback"
          label={t('rows.feedback')}
          value={t(`feedback.${s.mistakeFeedback}`)}
          onPress={() => router.push('/settings/feedback')}
        />
        <ListRow icon="recitation" label={t('rows.mode')} value={soon} static />
        <ListRow icon="hide" label={t('rows.hide')} value={soon} static />
      </Group>
      <Group title={t('groups.listening')}>
        <ListRow
          icon="reciter"
          label={t('rows.reciter')}
          value={language === 'ar' ? reciter.ar : reciter.latin}
          onPress={() => router.push('/settings/reciter')}
        />
        <ListRow icon="speed" label={t('rows.speed')} value={soon} static />
        <ListRow icon="repeat" label={t('rows.repeat')} value={soon} static />
      </Group>
      <Group title={t('groups.quran')}>
        <ListRow icon="view" label={t('rows.layout')} value={soon} static />
        <ListRow icon="tajweed" label={t('rows.tajweed')} value={soon} static />
        <ListRow icon="fontSize" label={t('rows.fontSize')} value={soon} static />
      </Group>
      <Group title={t('groups.appearance')}>
        <ListRow
          testID="row-language"
          icon="language"
          label={t('settings.language')}
          value={LANGUAGE_NAMES[language]}
          onPress={() => router.push('/settings/language')}
        />
        <ListRow
          testID="row-theme"
          icon="theme"
          label={t('rows.theme')}
          value={t(`theme.${s.theme}`)}
          onPress={() => router.push('/settings/theme')}
        />
        {language === 'ar' ? (
          <ListRow
            icon={{ glyph: '١٢٣' }}
            label={t('rows.digits')}
            toggle={s.arabicDigits}
            onToggle={(on) => s.set({ arabicDigits: on })}
          />
        ) : null}
        <ListRow
          icon="haptics"
          label={t('rows.haptics')}
          toggle={s.haptics}
          onToggle={(on) => s.set({ haptics: on })}
        />
      </Group>
      <Group title={t('groups.downloads')}>
        <ListRow icon="download" label={t('rows.recitations')} value={soon} static />
        <ListRow icon="mushaf" label={t('rows.pageFonts')} value={soon} static />
        <ListRow icon="translation" label={t('rows.translations')} value={soon} static />
      </Group>
      <Group title={t('groups.about')}>
        <ListRow
          icon="privacy"
          label={t('rows.privacy')}
          onPress={() => router.push('/settings/about')}
        />
        <ListRow
          icon="licences"
          label={t('about.licences')}
          onPress={() => router.push('/settings/licences')}
        />
        <ListRow
          icon="version"
          label={t('about.version')}
          value={Constants.expoConfig?.version ?? ''}
          static
        />
        <ListRow
          icon="code"
          label={t('about.repo')}
          value="GitHub"
          onPress={() => void Linking.openURL(REPO_URL)}
        />
      </Group>
    </SubScreen>
  );
}

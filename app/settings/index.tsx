import { useRouter } from 'expo-router';

import { Group } from '@/components/Group';
import { ListRow } from '@/components/ListRow';
import { SubScreen } from '@/components/SubScreen';
import { reciterById } from '@/data/reciters';
import { useT } from '@/i18n';
import { LANGUAGE_NAMES } from '@/i18n/languages';
import { useSettings } from '@/lib/settings';

export default function Settings() {
  const { t, language } = useT();
  const router = useRouter();
  const s = useSettings((st) => st);
  const reciter = reciterById(s.reciter);

  return (
    <SubScreen title={t('settings.title')}>
      <Group title={t('groups.reading')}>
        <ListRow
          testID="row-theme"
          icon="theme"
          label={t('rows.theme')}
          value={t(`theme.${s.theme}`)}
          onPress={() => router.push('/settings/theme')}
        />
        {language === 'ar' ? (
          <ListRow
            icon="digits"
            label={t('rows.digits')}
            toggle={s.arabicDigits}
            onToggle={(on) => s.set({ arabicDigits: on })}
          />
        ) : null}
        <ListRow
          icon="grain"
          label={t('rows.grain')}
          toggle={s.grain}
          onToggle={(on) => s.set({ grain: on })}
        />
        <ListRow
          icon="haptics"
          label={t('rows.haptics')}
          toggle={s.haptics}
          onToggle={(on) => s.set({ haptics: on })}
        />
      </Group>
      <Group title={t('groups.audio')}>
        <ListRow
          icon="reciter"
          label={t('rows.reciter')}
          value={language === 'ar' ? reciter.ar : reciter.latin}
          onPress={() => router.push('/settings/reciter')}
        />
      </Group>
      <Group title={t('groups.recitation')}>
        <ListRow icon="recitation" label={t('rows.check')} value={t('coming.eyebrow')} static />
      </Group>
      <Group title={t('groups.language')}>
        <ListRow
          testID="row-language"
          icon="language"
          label={t('settings.language')}
          value={LANGUAGE_NAMES[language]}
          onPress={() => router.push('/settings/language')}
        />
      </Group>
      <Group title={t('groups.about')}>
        <ListRow
          icon="info"
          label={t('rows.about')}
          onPress={() => router.push('/settings/about')}
        />
      </Group>
    </SubScreen>
  );
}

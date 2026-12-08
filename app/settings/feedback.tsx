import { ChoiceTile } from '@/components/ChoiceTile';
import { SubScreen } from '@/components/SubScreen';
import { Text } from '@/components/Text';
import { useT } from '@/i18n';
import { useSettings, type MistakeFeedback } from '@/lib/settings';

const CHOICES: MistakeFeedback[] = ['vibration', 'sound', 'both', 'none'];

export default function FeedbackSettings() {
  const { t } = useT();
  const current = useSettings((s) => s.mistakeFeedback);
  const set = useSettings((s) => s.set);

  return (
    <SubScreen title={t('rows.feedback')}>
      <Text tone="muted">{t('feedback.body')}</Text>
      {CHOICES.map((c) => (
        <ChoiceTile
          key={c}
          testID={`feedback-${c}`}
          label={t(`feedback.${c}`)}
          selected={c === current}
          onPress={() => set({ mistakeFeedback: c })}
        >
          <Text weight="medium">{t(`feedback.${c}`)}</Text>
        </ChoiceTile>
      ))}
    </SubScreen>
  );
}

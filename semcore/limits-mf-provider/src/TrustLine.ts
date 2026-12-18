import type { MessageTextOutput } from '@formatjs/intl';

import type { localizedMessages } from './translations/__intergalactic-dynamic-locales';

type MessageId = keyof typeof localizedMessages['en'];
type Translator = (messageId: MessageId, variables?: {}) => MessageTextOutput;

export interface TrustLineTexts {
  cancelAnytime(): MessageTextOutput;
  cancelAnytimeDetails(): MessageTextOutput;
}

export function createTrustLine(t: Translator): TrustLineTexts {
  return {
    cancelAnytime: function () {
      return t('cancelAnytime');
    },
    cancelAnytimeDetails: function () {
      return t('cancelAnytimeDetails');
    },
  };
}

import type { MessageTextOutput } from '@formatjs/intl';

import type { localizedMessages } from './translations/__intergalactic-dynamic-locales';

type MessageId = keyof typeof localizedMessages['en'];
type Translator = (messageId: MessageId, variables?: {}) => MessageTextOutput;

interface SeamlessPurchaseResultSuccess {
  gotIt(): MessageTextOutput;
}

interface SeamlessPurchaseResultError {
  title(): MessageTextOutput;
  description(): MessageTextOutput;
  tryAgain(): MessageTextOutput;
  contactSupport(): MessageTextOutput;
}

export interface SeamlessPurchaseResultTexts {
  success: SeamlessPurchaseResultSuccess;
  error: SeamlessPurchaseResultError;
}

export function createSpnResult(t: Translator): SeamlessPurchaseResultTexts {
  return {
    success: {
      gotIt: function () {
        return t('seamlessPurchaseNotice.successModal.gotIdButton');
      },
    },
    error: {
      title: function () {
        return t('seamlessPurchaseNotice.errorModal.title');
      },
      description: function () {
        return t('seamlessPurchaseNotice.errorModal.description');
      },
      tryAgain: function () {
        return t('seamlessPurchaseNotice.errorModal.tryAgainButton');
      },
      contactSupport: function () {
        return t('seamlessPurchaseNotice.errorModal.contactSupportLink');
      },
    },
  };
}

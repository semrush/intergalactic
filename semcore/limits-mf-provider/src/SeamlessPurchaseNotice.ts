import type { MessageTextOutput } from '@formatjs/intl';

import type { localizedMessages } from './translations/__intergalactic-dynamic-locales';

type MessageId = keyof typeof localizedMessages['en'];
type Translator = (messageId: MessageId, variables?: {}) => MessageTextOutput;

interface SeamlessPurchaseDefault {
  title(data: { price: string }): MessageTextOutput;
  description(data: { name: string; price: string }): MessageTextOutput;
  descriptionDetails(): MessageTextOutput;
  showDetailsAriaLabel(): MessageTextOutput;
  descriptionDetailsAboutPrice(): MessageTextOutput;
}

interface SeamlessPurchaseProcessing {
  title(): MessageTextOutput;
  description(): MessageTextOutput;
}

export interface SeamlessPurchaseTexts {
  default: SeamlessPurchaseDefault;
  processing: SeamlessPurchaseProcessing;
}

export function createSpn(t: Translator): SeamlessPurchaseTexts {
  return {
    default: {
      title: function (data) {
        return t('seamlessPurchaseNotice.title', data);
      },
      description: function (data) {
        return t('seamlessPurchaseNotice.description', data);
      },
      descriptionDetails: function () {
        return t('seamlessPurchaseNotice.descriptionDetails');
      },
      showDetailsAriaLabel: function (): MessageTextOutput {
        return t('seamlessPurchaseNotice.showDetails:aria-labels');
      },
      descriptionDetailsAboutPrice: function (): MessageTextOutput {
        return t('seamlessPurchaseNotice.descriptionDetailsAboutPrice');
      },
    },
    processing: {
      title: function () {
        return t('seamlessPurchaseNotice.processingState.title');
      },
      description: function () {
        return t('seamlessPurchaseNotice.processingState.description');
      },
    },
  };
}

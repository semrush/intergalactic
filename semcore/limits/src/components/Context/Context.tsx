import { Context as I18nContext } from '@semcore/core/lib/utils/enhances/WithI18n';
import logger from '@semcore/core/lib/utils/logger';
import type { ILimitsMFProvider, Lang, LimitsProviderCtor } from '@semcore/limits-mf-provider';
import Link from '@semcore/link';
import type { ProviderProps } from 'react';
import React, { createContext } from 'react';

export const Context = createContext<ILimitsMFProvider | undefined>(undefined);

export const LimitsProvider: React.FC<ProviderProps<LimitsProviderCtor<React.ReactNode> | undefined>> = (props) => {
  const i18nContext = (React.useContext(I18nContext) ?? 'en') as Lang;
  const LimitsProviderCtor = props.value;

  const limitsProvider = React.useMemo(() => {
    if (LimitsProviderCtor === undefined) {
      return undefined;
    }

    if (!__LIMITS_MF_PROVIDER_VERSION__.includes(LimitsProviderCtor.version)) {
      logger.warn(
        true,
        `Version of LimitsMFProvider is [${LimitsProviderCtor.version}] while limits package accepts only one of [${__LIMITS_MF_PROVIDER_VERSION__.join(', ')}]`,
        'LimitsProvider',
      );
      return undefined;
    }

    return new LimitsProviderCtor(i18nContext, {
      bold: (children: string[]) => <b key=''>{children}</b>,
      link: (children: string[], props) => {
        return (<Link key={props.href} href={props.href} target={props.target}>{children}</Link>);
      },
    });
  }, [i18nContext, LimitsProviderCtor]);

  return (
    <Context.Provider value={limitsProvider}>
      {props.children}
    </Context.Provider>
  );
};

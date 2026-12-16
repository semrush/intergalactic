import { Context as I18nContext } from '@semcore/core/lib/utils/enhances/WithI18n';
import type { ILimitsMFProvider, Lang, LimitsRenderer } from '@semcore/limits-mf-provider';
import Link from '@semcore/link';
import type { ProviderProps } from 'react';
import React, { createContext } from 'react';

type LimitsProviderCtor = new (lang: Lang, renderer: LimitsRenderer<React.ReactNode>) => ILimitsMFProvider;

export const Context = createContext<ILimitsMFProvider | undefined>(undefined);

export const LimitsProvider: React.FC<ProviderProps<LimitsProviderCtor | undefined>> = (props) => {
  const i18nContext = (React.useContext(I18nContext) ?? 'en') as Lang;
  const LimitsProviderCtor = props.value;

  const limitsProvider = React.useMemo(() => {
    return LimitsProviderCtor === undefined
      ? undefined
      : new LimitsProviderCtor(i18nContext, {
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

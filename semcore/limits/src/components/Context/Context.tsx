import { Context as I18nContext } from '@semcore/core/lib/utils/enhances/WithI18n';
import type { ILimitsProvider, Lang } from '@semcore/limits-mf-provider';
import type { ProviderProps } from 'react';
import React, { createContext } from 'react';

export const Context = createContext<ILimitsProvider | undefined>(undefined);

export const LimitsProvider: React.FC<ProviderProps<ILimitsProvider | undefined>> = (props) => {
  const i18nContext = (React.useContext(I18nContext) ?? 'en') as Lang;
  const [limits, setLimits] = React.useState<ILimitsProvider | undefined>(undefined);

  React.useEffect(() => {
    setLimits(props.value);
  }, [props.value]);

  React.useEffect(() => {
    if (i18nContext !== undefined) {
      limits?.changeLanguage(i18nContext);
    }
  }, [i18nContext, limits]);

  return (
    <Context.Provider value={limits}>
      {props.children}
    </Context.Provider>
  );
};

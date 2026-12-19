import { Context as I18nContext } from '@semcore/core/lib/utils/enhances/WithI18n';
import logger from '@semcore/core/lib/utils/logger';
import type { ILimitsMFProvider, Lang, LimitsProviderCtor } from '@semcore/limits-mf-provider';
import Link from '@semcore/link';
import type { ProviderProps } from 'react';
import React, { createContext } from 'react';

import { peerDependencies } from '../../../package.json';

const providerRange = typeof __LIMITS_MF_PROVIDER_RANGE__ !== 'undefined'
  ? __LIMITS_MF_PROVIDER_RANGE__
  : peerDependencies['@semcore/limits-mf-provider'];

export const limitsMfProviderVersions = providerRange
  .split('||')
  .map((item) => Number.parseInt(item.trim().replace(/^[~^]/, ''), 10));

const isValidMfProviderVersion = (mfVersion: number) => {
  if (limitsMfProviderVersions.includes(mfVersion)) {
    return true;
  }

  logger.console(
    'error',
    `The LimitsProvider version is [${mfVersion}] whereas the @semcore/limits package only accepts one of [${limitsMfProviderVersions.join(', ')}]`,
    'LimitsContext',
  );
  return false;
};

export const Context = createContext<ILimitsMFProvider | undefined>(undefined);

export const LimitsProvider: React.FC<ProviderProps<LimitsProviderCtor<React.ReactNode> | undefined>> = (props) => {
  const i18nContext = (React.useContext(I18nContext) ?? 'en') as Lang;
  const LimitsProviderCtor = props.value;

  const limitsProvider = React.useMemo(() => {
    if (LimitsProviderCtor === undefined || !isValidMfProviderVersion(LimitsProviderCtor.version)) {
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

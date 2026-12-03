import { LimitsOverlay } from '@semcore/limits';
import { DataTable } from '@semcore/ui/data-table';
import React from 'react';
import { fn } from 'storybook/test';

export type ScrollInTableProps = {
  loading?: boolean;
  rowsLimit?: number;
  columnsLimit?: number;
};

const Demo = (props: ScrollInTableProps) => {
  const { rowsLimit, columnsLimit } = props;

  return (
    <DataTable
      data={data}
      aria-label='Scroll inside'
      wMax={800}
      hMax={200}
      limit={{
        fromRow: rowsLimit,
        fromColumn: columnsLimit,
        renderOverlay() {
          return (
            <LimitsOverlay
              title={'You\'ve reached your report limit for today'}
              description='To increase your daily report limit,upgrade to a Guru plan.'
              primaryCta={{ text: 'Upgrade to Guru', action: fn() }}
              secondaryCta={{ text: 'View demo', action: fn() }}
              features={[]}
            />
          );
        },
      }}
      loading={props.loading}
      headerProps={{ sticky: true, withScrollBar: true }}
      columns={[
        { name: 'keyword', children: 'Keyword', gtcWidth: '300px' },
        { name: 'kd', children: 'KD,%', gtcWidth: '200px' },
        { name: 'cpc', children: 'CPC', gtcWidth: '400px' },
        { name: 'vol', children: 'Vol.', gtcWidth: '200px' },
      ]}
    />
  );
};
export const scrollInTableProps: ScrollInTableProps = {
  columnsLimit: 0,
  rowsLimit: 1,
  loading: undefined,
};

Demo.defaultProps = scrollInTableProps;
const data = [
  {
    keyword: 'ebay buy',
    kd: '77.8',
    cpc: '$1.25',
    vol: '32,500,000',
  },
  {
    keyword: 'www.ebay.com',
    kd: '11.2',
    cpc: '$3.4',
    vol: '65,457,920',
  },
  {
    keyword: 'www.ebay.com',
    kd: '10',
    cpc: '$0.65',
    vol: '47,354,640',
  },
  {
    keyword: 'ebay buy',
    kd: '-',
    cpc: '$0',
    vol: 'n/a',
  },
  {
    keyword: 'ebay buy',
    kd: '75.89',
    cpc: '$0',
    vol: '21,644,290',
  },
  {
    keyword: 'ebay buy',
    kd: '77.8',
    cpc: '$1.25',
    vol: '32,500,000',
  },
  {
    keyword: 'www.ebay.com',
    kd: '11.2',
    cpc: '$3.4',
    vol: '65,457,920',
  },
  {
    keyword: 'www.ebay.com',
    kd: '10',
    cpc: '$0.65',
    vol: '47,354,640',
  },
  {
    keyword: 'ebay buy',
    kd: '-',
    cpc: '$0',
    vol: 'n/a',
  },
  {
    keyword: 'ebay buy',
    kd: '75.89',
    cpc: '$0',
    vol: '21,644,290',
  },
];

export default Demo;

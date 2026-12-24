import { LimitsOverlay } from '@semcore/limits';
import type { CellRenderProps, DataTableSort, SelectableRows } from '@semcore/ui/data-table';
import { DataTable } from '@semcore/ui/data-table';
import { NoData } from '@semcore/ui/widget-empty';
import React from 'react';

import { data } from './data';
import { defaults } from '../../../../../../../components/limits/__mocks__/features';

function rowMatchesNameQuery(row: Record<string, unknown>, query: string): boolean {
  const q = query.trim().toLowerCase();
  if (!q) {
    return true;
  }
  for (const [, value] of Object.entries(row)) {
    if (value == null) {
      continue;
    }
    if (typeof value === 'object') {
      continue;
    }
    if (String(value).toLowerCase().includes(q)) {
      return true;
    }
  }
  return false;
}

const BIG_TABLE_ROW_THEMES: Array<'success' | 'warning' | 'danger' | 'info' | 'muted'> = [
  'success',
  'warning',
  'danger',
  'info',
  'muted',
];

const TABLE_LIMIT: NonNullable<React.ComponentProps<typeof DataTable>['limit']> = {
  fromRow: 5,
  fromColumn: 3,
  renderOverlay: (
    <LimitsOverlay
      title='Report row limit'
      description='Upgrade to Guru to get higher limits.'
      features={defaults.features.slice(0, 3)}
      usage={{ min: 0, max: 10, value: 10, feature: 'Requests today', state: 'warning' }}
      primaryCta={{ text: 'Upgrade to Guru', action: () => {} }}
      secondaryCta={{ text: 'Maybe later', action: () => {} }}
    />
  ),
};

export type TableDemoState = 'default' | 'limited';

export type AccordionInTableProps = {
  loading: boolean;
  hintProps?: false;
  cropPosition?: 'end' | 'middle';
};

type Props = {
  loading: boolean;
  currentPage: number;
  selectedRows: SelectableRows<string>;
  columns: any[];
  CellRenderer: (props: CellRenderProps<any, any>) => { p?: number; children?: React.ReactNode };
  variant?: React.ComponentProps<typeof DataTable>['variant'];
  demoState?: TableDemoState;
  nameSearchQuery?: string;
};

const Demo = (props: Props) => {
  const demoState = props.demoState ?? 'default';
  const tableData = React.useMemo(() => {
    const rows = data(props.currentPage);
    const q = props.nameSearchQuery?.trim() ?? '';
    if (!q) {
      return rows;
    }
    return rows.filter((row) => rowMatchesNameQuery(row as Record<string, unknown>, q));
  }, [props.currentPage, props.nameSearchQuery]);

  const [sort, setSort] = React.useState<DataTableSort<any>>(['payment_status', 'desc']);
  const sortedData = React.useMemo(
    () =>
      [...tableData].sort((aRow, bRow) => {
        const [prop, sortDirection] = sort;

        const aRaw = aRow[prop as keyof typeof aRow];
        const bRaw = bRow[prop as keyof typeof bRow];
        const a = prop === 'amount_base' ? Number(aRaw ?? 0) : (aRaw ?? '');
        const b = prop === 'amount_base' ? Number(bRaw ?? 0) : (bRaw ?? '');
        if (a === b) return 0;
        if (sortDirection === 'asc') return a > b ? 1 : -1;
        else return a > b ? -1 : 1;
      }),
    [sort, tableData],
  );

  const loading = props.loading;
  const showEmptySearch = Boolean(props.nameSearchQuery?.trim()) && sortedData.length === 0;

  return (
    <DataTable
      variant={props.variant}
      loading={loading}
      data={sortedData}
      sideIndents='wide'
      aria-label='Accordion inside table'
      w='100%'
      defaultGridTemplateColumnWidth='1fr'
      selectedRows={props.selectedRows}
      headerProps={{
        sticky: true,
        top: 0,
        withScrollBar: true,
      }}
      uniqueRowKey='payment_intent_id'
      columns={props.columns}
      renderCell={props.CellRenderer}
      sort={sort}
      onSortChange={setSort}
      rowProps={(_row, rowIndex) => {
        const theme = BIG_TABLE_ROW_THEMES[rowIndex];
        return theme ? { theme } : {};
      }}
      {...(showEmptySearch
        ? {
            renderEmptyData: () => (
              <NoData type='nothing-found' my={7} mx='auto' />
            ),
          }
        : {})}
      {...(demoState === 'limited' ? { limit: TABLE_LIMIT } : {})}
    />
  );
};

export default Demo;

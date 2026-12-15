import { LimitsProvider, Context as LimitsContext } from './components/Context/Context';

export { default as LimitsNotice } from './components/Notice/Notice';
export { default as LimitsDemoReportNotice } from './components/DemoReportNotice/DemoReportNotice';
export { default as SeamlessPurchaseNotice } from './components/SeamlessPurchaseNotice/SeamlessPurchaseNotice';
export { default as LimitsDropdownContent } from './components/Dropdown/Content/DropdownContent';
export { default as LimitsDropdownNotice } from './components/Dropdown/Notice/DropdownNotice';
export { default as LimitsOverlay } from './components/Overlay/Overlay';
export { default as LimitsModal } from './components/Modal/Modal';

export type * as NSLimits from './types.ts';

export {
  LimitsProvider,
  LimitsContext,
};

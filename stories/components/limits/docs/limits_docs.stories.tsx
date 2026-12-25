import type { Meta, StoryObj } from '@storybook/react-vite';

import { LimitsProviderDecorator } from '../limitsProviderDecorator';
import DemoReport from './examples/demo-report';
import DropdownMenu from './examples/dropdown-menu';
import Modal from './examples/modal';
import Notice from './examples/notice';
import Overlay from './examples/overlay';
import SeamlessPurchase from './examples/seamless-purchase';
import Select from './examples/select';

const meta: Meta = {
  title: 'Components/Limits/Documentation',
  decorators: [LimitsProviderDecorator],
  args: { _withLimitsProvider: true },
};

export default meta;

export const LimitsNotice: StoryObj = { render: Notice };
export const LimitsDemoReportNotice: StoryObj = { render: DemoReport };
export const LimitsOverlay: StoryObj = { render: Overlay };
export const LimitsModal: StoryObj = { render: Modal };
export const LimitsNoticeInSelect: StoryObj = { render: Select };
export const LimitsNoticeInDropdownMenu: StoryObj = { render: DropdownMenu };
export const SeamlessPurchaseNotice: StoryObj = { render: SeamlessPurchase };

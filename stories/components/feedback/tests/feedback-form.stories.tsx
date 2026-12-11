import FeedbackForm from '@semcore/ui/feedback-form';
import type { Meta, StoryObj } from '@storybook/react-vite';

import BasicExample, { defaultFeedbackFormProps } from './examples/feedback_form_theme_loading';

const meta: Meta<typeof FeedbackForm> = {
  title: 'Components/FeedbackForm/Tests',
  component: FeedbackForm,
};

export default meta;

export const Basic: StoryObj<typeof defaultFeedbackFormProps> = {
  render: BasicExample,
  argTypes: {
    libraryValidation: {
      control: { type: 'boolean' },
      description: 'Use built-in FeedbackForm.validate.description / FeedbackForm.validate.email instead of the example validators',
    },
    submitStatus: {
      control: { type: 'select' },
      options: ['success', 'failed'],
      description: 'Status the mocked server returns after submit',
    },
  },
  args: defaultFeedbackFormProps,
};

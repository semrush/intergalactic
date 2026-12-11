import ChatM from '@semcore/icon/Chat/m';
import { Box, Flex } from '@semcore/ui/base-components';
import { ButtonLink } from '@semcore/ui/button';
import Dropdown from '@semcore/ui/dropdown';
import FeedbackForm from '@semcore/ui/feedback-form';
import Input from '@semcore/ui/input';
import Link from '@semcore/ui/link';
import Textarea from '@semcore/ui/textarea';
import { Text } from '@semcore/ui/typography';
import React from 'react';

const validate = {
  description: (value = '') => {
    const splitText = value.split(' ');
    const numberSpaces = splitText.reduce((acc, item) => {
      if (!item.length) {
        acc += 1;
      }
      return acc;
    }, 0);
    if ([...value].length - numberSpaces < 10 || splitText.length <= 2) {
      return 'Your feedback must contain at least 3 words (10 characters).';
    }
  },
  email: (value = '') => {
    validate.description(value);
    if (!/.+@.+\..+/i.test(String(value).toLowerCase())) {
      return 'Please enter valid email.\t';
    }
  },
};

type FeedbackProps = {
  status: string;
  onSubmit: (data: any) => void;
  onCancel: () => void;
  onChange: (event: any, trigger: string) => void;
  value: { description: string; email: string };
};

class Feedback extends React.PureComponent<FeedbackProps> {
  ref = React.createRef<HTMLDivElement>();

  componentDidMount(): void {
    // need this timeout because Feedback component used in function component
    setTimeout(() => {
      this.ref.current?.focus();
    }, 0);
  }

  componentDidUpdate(prevProps: Readonly<FeedbackProps>): void {
    if (prevProps.status !== 'success' && this.props.status === 'success') {
      this.ref.current?.parentElement?.focus();
    }
  }

  handleChange = (fn: (e: React.SyntheticEvent<HTMLInputElement>) => void) => (_: string, e: React.SyntheticEvent<HTMLInputElement>) => {
    fn(e);
    this.props.onChange(e, e.currentTarget.id);
  };

  render() {
    const { status, onSubmit, onCancel, value } = this.props;

    if (status === 'success') {
      return (
        <FeedbackForm.Success ref={this.ref}>Thank you for your feedback!</FeedbackForm.Success>
      );
    }

    return (
      <FeedbackForm
        onSubmit={onSubmit}
        loading={status === 'loading'}
        onKeyDown={(e: React.KeyboardEvent) => {
          if (e.key === 'Escape') {
            onCancel();
          }
        }}
      >
        <Box p={4}>
          <Flex direction='column'>
            <Text mb={2} size={200} tag='label' htmlFor='description'>
              Tell us your suggestion or report an issue
            </Text>
            <FeedbackForm.Item
              name='description'
              validate={validate.description}
              initialValue={value.description}
              placement='left-start'
              flip={{
                fallbackPlacements: ['right-start', 'bottom'],
              }}
              validateOnBlur={value.description === '' ? false : true}
            >
              {({ input }: any) => (
                <Textarea
                  {...input}
                  autoFocus
                  h={80}
                  onChange={this.handleChange(input.onChange)}
                  id='description'
                />
              )}
            </FeedbackForm.Item>
          </Flex>
          <Flex mt={4} direction='column'>
            <Text mb={2} size={200} tag='label' htmlFor='email'>
              Reply-to email
            </Text>
            <FeedbackForm.Item
              name='email'
              validate={validate.email}
              initialValue={value.email}
              validateOnBlur={value.email === '' ? false : true}
            >
              {({ input }: any) => (
                <Input state={input.state}>
                  <Input.Value
                    {...input}
                    onChange={this.handleChange(input.onChange)}
                    id='email'
                    type='email'
                    autoComplete='email'
                    aria-describedby='email-description'
                  />
                </Input>
              )}
            </FeedbackForm.Item>
          </Flex>
          <Box mt={2}>
            <Text size={200} color='text-secondary' id='email-description'>
              We will only use this email to respond to you on your feedback.
              {' '}
              <Link href='https://www.semrush.com/company/legal/privacy-policy/'>
                Privacy Policy
              </Link>
            </Text>
          </Box>
          <Flex mt={4}>
            <FeedbackForm.Submit>Send feedback</FeedbackForm.Submit>
            <FeedbackForm.Cancel onClick={onCancel}>Cancel</FeedbackForm.Cancel>
          </Flex>
        </Box>
        <FeedbackForm.Notice
          hidden={status === 'failed'}
          text={(
            <>
              Need help?
              {' '}
              <Link href='https://www.semrush.com/company/contacts/'>Contact us</Link>
            </>
          )}
        />
        <FeedbackForm.Notice
          hidden={status !== 'failed'}
          theme='danger'
          text={(
            <>
              Your message has not been sent. Please try again or
              {' '}
              <Link href='https://www.semrush.com/company/contacts/'>contact us</Link>
              .
            </>
          )}
        />
      </FeedbackForm>
    );
  }
}

class FeedbackLink extends React.PureComponent {
  state = { status: 'default', value: { description: '', email: '' } };
  timeout: any;
  onSubmit = () => {
    this.requestServer('success', 1000);
    this.setState({ status: 'loading' });
  };

  onChange = (e: React.SyntheticEvent<HTMLInputElement>, trigger: string) => {
    const { value } = e.currentTarget;
    this.setState({ value: { ...this.state.value, [trigger]: value } });
  };

  requestServer = (status: string, time = 500, cb = () => {}) => {
    this.timeout = setTimeout(() => {
      this.setState({ status });
      cb();
    }, time);
  };

  componentWillUnmount() {
    clearTimeout(this.timeout);
  }

  render() {
    const { status, value } = this.state;
    return (
      <Dropdown>
        <Dropdown.Trigger tag={ButtonLink} addonLeft={ChatM}>
          Send feedback
        </Dropdown.Trigger>
        <Dropdown.Popper aria-label='Feedback form' tabIndex={-1}>
          {(_props, { visible }) => (
            <Feedback
              status={status}
              onCancel={() => visible(false)}
              onSubmit={() => this.onSubmit()}
              value={value}
              onChange={this.onChange}
            />
          )}
        </Dropdown.Popper>
      </Dropdown>
    );
  }
}

const Demo = () => {
  return <FeedbackLink />;
};

export default Demo;

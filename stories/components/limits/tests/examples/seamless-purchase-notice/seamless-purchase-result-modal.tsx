import { SeamlessPurchaseNotice } from '@semcore/limits';
import Button from '@semcore/ui/button';
import React from 'react';

type Props = {
  state: 'success' | 'error';
  title: string;
  description: string;
  /** Empty means the component's default support page. */
  supportLink?: string;
  visible: boolean;
  _withLimitsProvider: boolean;
};

const Demo = (props: Props) => {
  const { state, title, description, supportLink, visible: initialVisible } = props;
  const [visible, setVisible] = React.useState(initialVisible);
  const close = () => setVisible(false);

  return (
    <>
      <Button onClick={() => setVisible(true)}>Open modal</Button>
      {state === 'success'
        ? (
            <SeamlessPurchaseNotice.ResultModal
              state='success'
              title={title}
              description={description}
              ctaAction={close}
              visible={visible}
              onClose={close}
            />
          )
        : (
            <SeamlessPurchaseNotice.ResultModal
              state='error'
              supportLink={supportLink || undefined}
              ctaAction={() => console.log('try again')}
              visible={visible}
              onClose={close}
            />
          )}
    </>
  );
};

export const defaultProps: Props = {
  state: 'success',
  title: 'SuperApp is added to your subscription',
  description: 'You can start using it right now.',
  supportLink: '',
  visible: true,
  _withLimitsProvider: true,
};

Demo.defaultProps = defaultProps;

export default Demo;

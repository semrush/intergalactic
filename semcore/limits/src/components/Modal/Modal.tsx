import { Box } from '@semcore/base-components';
import Button from '@semcore/button';
import { Component, createComponent, Root, sstyled } from '@semcore/core';
import UiKitModal from '@semcore/modal';
import React from 'react';

import styles from './modal.shadow.css';
import type { NSLimitsModal } from './Modal.type';
import Steps from '../../inner-components/Steps/Steps';

class ModalRoot extends Component<NSLimitsModal.Props> {
  static displayName = 'Limits.Modal';
  static style = styles;

  render() {
    const SModal = Root;
    const SModalGrid = Box;
    const SModalContent = Box;
    const SModalAdvanced = Box;
    const SModalActions = Box;
    const { styles, advanced } = this.asProps;

    return sstyled(styles)(
      <SModal render={UiKitModal}>
        <UiKitModal.Overlay>
          <UiKitModal.Window p={0}>
            <SModalGrid withAdvanced={Boolean(advanced)}>
              <SModalContent>
                <UiKitModal.Title>Title</UiKitModal.Title>
                <Box>Description</Box>

                <Box>cards???</Box>
              </SModalContent>
              {Boolean(advanced) && (
                <SModalAdvanced>
                  <Steps title='Title' current={['a', 'descr']} selected={['b', 'descr']} normal={['c', 'descr']} />
                </SModalAdvanced>
              )}
              <SModalActions withAdvanced={Boolean(advanced)}>
                <Button use='primary'>Upgrade to plan</Button>
                <Button use='secondary'>View demo</Button>
              </SModalActions>
            </SModalGrid>
          </UiKitModal.Window>
        </UiKitModal.Overlay>
      </SModal>,
    );
  }
}

const Modal = createComponent<NSLimitsModal.Component, typeof ModalRoot>(ModalRoot);

export default Modal;

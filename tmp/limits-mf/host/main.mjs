import { createInstance } from '@module-federation/enhanced/runtime';
import { config, remotes } from '../component-provider-config.mjs';

const federation = createInstance({ name: 'limits_smoke_host', remotes });

async function getComponent(name) {
  const component = await federation.loadRemote(config[name].path);
  if (typeof component?.mount !== 'function') {
    throw new Error(`${name} does not export mount()`);
  }
  return component;
}

function showError(error) {
  const message = document.querySelector('#error');
  message.textContent = error.message;
  message.hidden = false;
  console.error(error);
}

const button = document.querySelector('#open-limits');
const usage = { value: 8, max: 10, feature: 'Reports', state: 'warning' };

getComponent('LimitsNotice')
  .then(({ mount }) => mount(document.querySelector('#notice'), {
    title: 'Report limit',
    text: 'You have used 8 of 10 reports.',
    usage,
    primaryCta: { text: 'View limits', action: openModal },
  }))
  .catch(showError);

let modal;
async function openModal(event) {
  if (modal || button.disabled) return;
  const trigger = event.currentTarget;
  button.disabled = true;
  try {
    const { mount } = await getComponent('LimitsModal');
    const closeModal = () => {
      modal.unmount();
      modal = undefined;
      trigger.focus();
    };
    modal = mount(document.querySelector('#modal'), {
      title: 'Report limits',
      description: 'You have used 8 of 10 reports.',
      usage,
      primaryCta: { text: 'Got it', action: closeModal },
      features: [
        { description: 'reports per month', changes: [10, 50] },
        { description: 'projects', changes: [1, 5] },
      ],
      image: { width: 280, height: 200 },
      onClose: closeModal,
    });
  } catch (error) {
    showError(error);
  } finally {
    button.disabled = false;
  }
}

button.addEventListener('click', openModal);

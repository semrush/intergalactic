import { ScopedLayoutScheduler } from '../utils/layoutScheduler';

type Constructor = new (...args: any[]) => {
  componentWillUnmount?(): void;
};

interface WithLayoutScheduler {
  layoutScheduler: ScopedLayoutScheduler;
}

function withLayoutScheduler<C extends Constructor>(Class: C): C {
  return class extends Class implements WithLayoutScheduler {
    layoutScheduler = new ScopedLayoutScheduler();

    componentWillUnmount() {
      super.componentWillUnmount?.();

      this.layoutScheduler.cancel();
    }
  };
}

export default withLayoutScheduler;

export type { WithLayoutScheduler };

import SpinContainer from '@semcore/ui/spin-container';
import React, { useState } from 'react';

function Demo() {
  const [isLoading, setIsLoading] = useState(false);
  const [clickCount, setClickCount] = useState(0);
  const [isOverlayMounted, setIsOverlayMounted] = useState(false);

  return (
    <div style={{ border: '1px solid #ccc', padding: 16, borderRadius: 6, width: 320 }}>
      <div style={{ marginBottom: 12, fontSize: 12, color: '#666' }}>
        Button clicks: <b>{clickCount}</b>
      </div>

      <SpinContainer
        duration={0}
        loading={isLoading}
      >

        <SpinContainer.Content>
          <div style={{ padding: 12, background: '#f5f5f5', borderRadius: 4 }}>
            <button onClick={() => setClickCount((prevValue) => prevValue + 1)}>
              Click me
            </button>
            <div style={{ fontSize: 12, marginTop: 8, color: '#888' }}>
              Is overlay mounted: {isOverlayMounted.toString()}
            </div>
          </div>
        </SpinContainer.Content>
        <SpinContainer.Overlay ref={(ref: HTMLDivElement) => {
          setIsOverlayMounted(ref !== null ? true : false);
        }}
        />
      </SpinContainer>

      <button
        onClick={() => {
          setIsLoading(true);
          setTimeout(() => setIsLoading(false), 200);
        }}
        style={{ marginTop: 12 }}
        disabled={isLoading}
      >
        {isLoading ? 'Loading…' : `Trigger spinner (0ms)`}
      </button>
    </div>
  );
}

export default () => <Demo />;

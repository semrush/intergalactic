import { Flex } from '@semcore/ui/base-components';
import Button from '@semcore/ui/button';
import SidePanel from '@semcore/ui/side-panel';
import Tag from '@semcore/ui/tag';
import { List, Text } from '@semcore/ui/typography';
import React from 'react';

const keyValues = [
  { label: 'Label', value: 'Value' },
  { label: 'Label', value: 'Value' },
  { label: 'Label', value: 'Value' },
];

const listItems = [
  'List item with a short description',
  'List item with a short description',
  'List item with a short description',
];

export function OpenSidePanel() {
  const [visible, setVisible] = React.useState(false);

  return (
    <>
      <Button onClick={() => setVisible(true)} w='fit-content'>Open SidePanel</Button>
      <SidePanel
        visible={visible}
        onClose={() => setVisible(false)}
        aria-labelledby='all-components-side-panel-title'
        w={640}
      >
        <SidePanel.Header>
          <Flex direction='column' gap={3} mt={6} mb={4}>
            <Flex gap={2}>
              <Tag theme='secondary'>Category</Tag>
              <Tag theme='secondary'>Status</Tag>
            </Flex>
            <SidePanel.Title id='all-components-side-panel-title'>Panel title</SidePanel.Title>
          </Flex>
        </SidePanel.Header>
        <SidePanel.Body>
          <Flex direction='column' gap={6}>
            <Text size={200} color='text-secondary' tag='p'>
              Short description of the object or the task. It gives the context the user needs before taking an action.
            </Text>
            <Flex gap={2} alignItems='center'>
              <Text size={200} color='text-secondary'>Key metric</Text>
              <Text size={200} medium>Value</Text>
            </Flex>
            <Flex direction='column' gap={3}>
              <Text size={300} bold tag='h3'>Secondary and strong secondary bg examples</Text>
              <Flex
                direction='column'
                gap={3}
                p={5}
                bg='bg-secondary-neutral'
                borderRadius='surface-rounded'
              >
                {keyValues.map((row, index) => (
                  <Flex key={index} justifyContent='space-between' w='100%'>
                    <Text size={200} color='text-secondary'>{row.label}</Text>
                    <Text size={200} medium>{row.value}</Text>
                    <Button>Secondary action</Button>
                  </Flex>
                ))}
              </Flex>
              <Flex
                direction='column'
                gap={3}
                p={5}
                bg='bg-secondary-neutral-strong'
                borderRadius='surface-rounded'
              >
                {keyValues.map((row, index) => (
                  <Flex key={index} justifyContent='space-between' w='100%'>
                    <Text size={200} color='text-secondary'>{row.label}</Text>
                    <Text size={200} medium>{row.value}</Text>
                    <Button>Secondary action</Button>
                  </Flex>
                ))}
              </Flex>
              <List size={200}>
                {listItems.map((item, index) => (
                  <List.Item key={index}>{item}</List.Item>
                ))}
              </List>
            </Flex>
          </Flex>
        </SidePanel.Body>
        <SidePanel.Footer justifyContent='flex-start'>
          <Button use='primary'>Primary action</Button>
          <Button>Secondary action</Button>
        </SidePanel.Footer>
      </SidePanel>
    </>
  );
}

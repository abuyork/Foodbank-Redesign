import { designRegistry } from './switcher/registry';
import { useActiveDesign } from './switcher/useActiveDesign';
import DesignSwitcher from './switcher/DesignSwitcher';

export default function App() {
  const { activeKey, setActiveKey } = useActiveDesign();
  const activeEntry = designRegistry.find((d) => d.key === activeKey) ?? designRegistry[0];
  const ActiveDesign = activeEntry.Component;

  return (
    <>
      <ActiveDesign />
      <DesignSwitcher entries={designRegistry} activeKey={activeEntry.key} onChange={setActiveKey} />
    </>
  );
}

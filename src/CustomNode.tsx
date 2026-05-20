import type { RGNodeSlotProps } from '@relation-graph/react';
import { HelpCircle, Monitor, Sandwich, Trophy, Truck, Utensils } from 'lucide-react';
import './node-animations.scss';

type IconSwitcherProps = {
  iconName?: string;
  size?: number;
  color?: string;
};

const IconSwitcher = ({ iconName, size = 24, color = 'currentColor' }: IconSwitcherProps) => {
  const props = { size, color };
  switch (iconName) {
    case 'desktop':
      return <Monitor {...props} />;
    case 'burger':
      return <Sandwich {...props} />;
    case 'delivery_truck':
      return <Truck {...props} />;
    case 'fries':
      return <Utensils {...props} />;
    case 'football':
      return <Trophy {...props} />;
    default:
      return <HelpCircle {...props} />;
  }
};

const CustomNode = ({ node }: RGNodeSlotProps) => {
  if (node.id === '2') {
    return (
      <div className="custom-root-node my-node-animation-01">
        <div className="custom-root-label">{node.text}</div>
      </div>
    );
  }

  return (
    <div className="custom-normal-node">
      <IconSwitcher iconName={node.data?.myicon as string | undefined} size={30} />
      <div className="my-node-text">{node.text}</div>
    </div>
  );
};

export default CustomNode;


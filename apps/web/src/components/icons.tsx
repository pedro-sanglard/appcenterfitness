import React from 'react';

const createMockIcon = (name: string) => {
  const MockIcon = React.forwardRef((props: any, ref: any) => {
    const { size = 24, color = 'currentColor', ...rest } = props;
    return (
      <svg ref={ref} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...rest}>
        <circle cx="12" cy="12" r="10" />
        <text x="12" y="16" textAnchor="middle" fontSize="10" fill={color} stroke="none">{name[0]}</text>
      </svg>
    );
  });
  MockIcon.displayName = `MockIcon(${name})`;
  return MockIcon;
};

export const Home = createMockIcon('Home');
export const Users = createMockIcon('Users');
export const Dumbbell = createMockIcon('Dumbbell');
export const Settings = createMockIcon('Settings');
export const LogOut = createMockIcon('LogOut');
export const Activity = createMockIcon('Activity');
export const AlertCircle = createMockIcon('Alert');
export const GripVertical = createMockIcon('Grip');
export const Search = createMockIcon('Search');
export const Save = createMockIcon('Save');
export const Plus = createMockIcon('Plus');
export const MoreVertical = createMockIcon('More');

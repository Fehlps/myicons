import React, { forwardRef } from 'react';
import Icon, { IconProps } from '../Icon';

const User = forwardRef<SVGSVGElement, IconProps>((props, ref) => (
  <Icon ref={ref} {...props}>
    <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </Icon>
));

User.displayName = 'User';

export default User;

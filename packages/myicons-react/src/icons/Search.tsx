import React, { forwardRef } from 'react';
import Icon, { IconProps } from '../Icon';

const Search = forwardRef<SVGSVGElement, IconProps>((props, ref) => (
  <Icon ref={ref} {...props}>
    <circle cx="11" cy="11" r="8" />
    <path d="m21 21-4.3-4.3" />
  </Icon>
));

Search.displayName = 'Search';

export default Search;

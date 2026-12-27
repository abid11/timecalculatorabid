import React from 'react';
import { handleInternalLinkClick } from '../lib/router';

interface SmartLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  to: string;
  scrollTop?: boolean;
}

export function Link({ to, scrollTop = true, onClick, children, ...rest }: SmartLinkProps) {
  return (
    <a
      href={to}
      onClick={(e) => {
        if (onClick) onClick(e);
        handleInternalLinkClick(e, to, scrollTop);
      }}
      {...rest}
    >
      {children}
    </a>
  );
}

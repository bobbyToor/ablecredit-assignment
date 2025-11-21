import { type ReactNode } from 'react';

export const TextButton = ({
  onClick,
  text,
  className,
  icon,
  disabled,
  style,
}: {
  text: string;
  onClick: () => void;
  className?: string;
  icon?: ReactNode;
  disabled?: boolean;
  style?: React.CSSProperties;
}) => {
  return (
    <button
      className={className}
      onClick={onClick}
      style={{ display: 'flex', gap: 8, alignItems: 'center', ...style }}
      disabled={disabled}
    >
      {icon}
      {text}
    </button>
  );
};

export const IconButton = ({
  onClick,
  icon,
  disabled,
  style,
}: {
  onClick: () => void;
  icon?: ReactNode;
  disabled?: boolean;
  style?: React.CSSProperties;
}) => {
  return (
    <button onClick={onClick} className="iconbutton" style={{ ...style }} disabled={disabled}>
      {icon}
    </button>
  );
};

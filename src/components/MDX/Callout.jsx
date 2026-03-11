import {
  Information,
  Warning,
  WarningAlt,
  Checkmark,
  Idea,
} from '@carbon/icons-react';

const typeConfig = {
  info: {
    icon: Information,
    label: 'Info',
    className: 'info',
    iconColor: 'var(--cds-support-info)',
  },
  warning: {
    icon: Warning,
    label: 'Warning',
    className: 'warning',
    iconColor: 'var(--cds-support-warning)',
  },
  danger: {
    icon: WarningAlt,
    label: 'Danger',
    className: 'danger',
    iconColor: 'var(--cds-support-error)',
  },
  success: {
    icon: Checkmark,
    label: 'Note',
    className: 'success',
    iconColor: 'var(--cds-support-success)',
  },
  tip: {
    icon: Idea,
    label: 'Tip',
    className: 'tip',
    iconColor: 'var(--tu-gold)',
  },
};

export default function Callout({ type = 'info', title, children }) {
  const config = typeConfig[type] || typeConfig.info;
  const Icon = config.icon;

  return (
    <div className={`callout ${config.className}`} role="note">
      <div className="callout-icon">
        <Icon size={20} style={{ color: config.iconColor }} />
      </div>
      <div className="callout-content">
        <div className="callout-title">{title || config.label}</div>
        <div className="callout-body">{children}</div>
      </div>
    </div>
  );
}

import { colors, radii } from '../theme';

interface FormFieldProps {
  label: string;
  placeholder?: string;
  type?: 'text' | 'number';
  value?: string | number;
}

export function FormField({ label, placeholder, type = 'text', value }: FormFieldProps) {
  return (
    <label style={{ display: 'block' }}>
      <span
        style={{
          display: 'block',
          marginBottom: 6,
          color: colors.textSecondary,
          fontSize: 13,
          fontWeight: 600,
        }}
      >
        {label}
      </span>
      <input
        type={type}
        defaultValue={value}
        placeholder={placeholder}
        style={{
          width: '100%',
          padding: '12px 14px',
          borderRadius: radii.md,
          border: `1px solid ${colors.border}`,
          background: colors.surfaceAlt,
          color: colors.textPrimary,
          fontSize: 14,
          transition: 'border-color 0.2s ease',
        }}
      />
    </label>
  );
}

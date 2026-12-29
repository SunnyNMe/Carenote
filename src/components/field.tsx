import { TextInput, View, type TextInputProps } from 'react-native';

import { Txt, useTextScale } from '@/components/txt';
import { FontFamily, Palette } from '@/constants/theme';
import { cn } from '@/lib/cn';

interface FieldProps extends Omit<TextInputProps, 'onChange'> {
  label?: string;
  hint?: string;
  multiline?: boolean;
  className?: string;
}

/** A labelled text field in the app's look. Single-line fields keep a fixed leading so text sits centred. */
export function Field({ label, hint, multiline, className, ...rest }: FieldProps) {
  const scale = useTextScale();
  return (
    <View className="gap-1.5">
      {label ? <Txt variant="label">{label}</Txt> : null}
      <TextInput
        accessibilityLabel={label}
        placeholderTextColor={Palette.placeholder}
        multiline={multiline}
        textAlignVertical={multiline ? 'top' : 'center'}
        className={cn(
          'bg-card text-foreground border-2 border-hairline rounded-2xl px-4',
          multiline ? 'py-3 min-h-24' : 'min-h-14 leading-none',
          className,
        )}
        style={{
          fontFamily: FontFamily.body,
          fontSize: 18 * scale,
          lineHeight: multiline ? 25 * scale : undefined,
        }}
        {...rest}
      />
      {hint ? (
        <Txt variant="meta" className="text-muted">
          {hint}
        </Txt>
      ) : null}
    </View>
  );
}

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
          'bg-paper text-foreground border border-hairline rounded-xl px-4',
          multiline ? 'py-3 min-h-22' : 'h-12 leading-none',
          className,
        )}
        style={{
          fontFamily: FontFamily.body,
          fontSize: 15 * scale,
          lineHeight: multiline ? 21 * scale : undefined,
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

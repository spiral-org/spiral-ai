import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export type BaseInputProps = {
  value: any;
  onChange: (value: any) => void;
  label?: string;
  placeholder?: string;
  error?: string;
  disabled?: boolean;
  className?: string;
  type?: string;
  maxLength?: number;
  options?: { label: string; value: string }[];
  [key: string]: any;
};

export default function BaseInput({
  value,
  onChange,
  label,
  placeholder,
  error,
  disabled,
  className,
  type = "text",
  maxLength,
  options,
  ...rest
}: BaseInputProps) {
  if (type === "toggle") {
    return (
      <div className="grid gap-2">
        {label && <Label>{label}</Label>}
        <button
          type="button"
          onClick={() => onChange(!value)}
          className={`inline-flex h-6 w-11 items-center rounded-full transition-colors ${
            value ? "bg-primary" : "bg-input"
          }`}
        >
          <span
            className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
              value ? "translate-x-6" : "translate-x-1"
            }`}
          />
        </button>
      </div>
    );
  }

  if (options) {
    return (
      <div className="grid gap-2">
        {label && <Label>{label}</Label>}
        <Select value={String(value)} onValueChange={onChange}>
          <SelectTrigger>
            <SelectValue placeholder={placeholder} />
          </SelectTrigger>
          <SelectContent>
            {options.map((opt) => (
              <SelectItem key={opt.value} value={opt.value}>
                {opt.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {error && <p className="text-sm text-destructive">{error}</p>}
      </div>
    );
  }

  return (
    <div className="grid gap-2">
      {label && <Label>{label}</Label>}
      <Input
        type={type}
        value={String(value ?? "")}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        disabled={disabled}
        className={className}
        maxLength={maxLength}
        {...rest}
      />
      {error && <p className="text-sm text-destructive">{error}</p>}
    </div>
  );
}

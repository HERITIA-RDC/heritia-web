import { ArrowUp } from "lucide-react";

interface GuardianInputProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  disabled?: boolean;
}

export function GuardianInput({
  value,
  onChange,
  onSubmit,
  disabled = false,
}: GuardianInputProps) {
  function handleKeyDown(event: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (
      event.key === "Enter" &&
      !event.shiftKey &&
      !event.nativeEvent.isComposing &&
      !disabled &&
      value.trim()
    ) {
      event.preventDefault();

      onSubmit();
    }
  }

  return (
    <div
      className="
        shrink-0

        border-t
        border-slate-200/80

        bg-white

        p-3
      "
    >
      <div
        className="
          flex
          items-end
          gap-2

          rounded-2xl

          border
          border-slate-200

          bg-slate-50

          p-2

          transition-colors

          focus-within:border-emerald-300
          focus-within:bg-white
          focus-within:ring-2
          focus-within:ring-emerald-100
        "
      >
        <textarea
          value={value}
          onChange={(event) => onChange(event.target.value)}
          onKeyDown={handleKeyDown}
          disabled={disabled}
          rows={1}
          placeholder="Poser une question au Gardien…"
          className="
            min-h-10
            max-h-28
            min-w-0
            flex-1
            resize-none

            bg-transparent

            px-2
            py-2

            text-sm

            text-slate-700

            outline-none

            placeholder:text-slate-400

            disabled:cursor-not-allowed
            disabled:opacity-50
          "
          aria-label="Question au Gardien"
        />

        <button
          type="button"
          onClick={onSubmit}
          disabled={disabled || !value.trim()}
          aria-label="Envoyer la question"
          className="
            flex
            h-9
            w-9
            shrink-0
            items-center
            justify-center

            rounded-xl

            bg-emerald-700

            text-white

            transition-all
            duration-200

            hover:bg-emerald-800

            disabled:pointer-events-none
            disabled:opacity-40

            focus-visible:outline-none
            focus-visible:ring-2
            focus-visible:ring-emerald-500
            focus-visible:ring-offset-2
          "
        >
          <ArrowUp className="h-4 w-4" />
        </button>
      </div>

      <p
        className="
          mt-1.5
          px-1

          text-[10px]

          text-slate-400
        "
      >
        Entrée pour envoyer · Maj + Entrée pour revenir à la ligne
      </p>
    </div>
  );
}

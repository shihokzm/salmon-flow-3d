import { Icon } from '@/src/components/icons';

type Props = {
  name: string;
  onClick: () => void;
  /** Just pressed: filled ink, with a check mark. */
  selected?: boolean;
  /** Another river is selected. */
  faded?: boolean;
};

export default function RiverLabel({
  name,
  onClick,
  selected = false,
  faded = false,
}: Props) {
  const look = selected
    ? 'bg-ink text-surface'
    : `${faded ? 'bg-surface/70' : 'bg-surface'} text-ink`;
  return (
    // 36px high on a phone. The invisible border makes it 44px to press.
    <button
      type="button"
      onClick={onClick}
      aria-current={selected || undefined}
      className={`relative inline-flex h-9 items-center gap-2 rounded-sm pr-[7px] pl-[14px] text-std-label tracking-[-0.02em] whitespace-nowrap shadow-panel after:absolute after:-inset-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:h-12 sm:gap-3 sm:rounded-md sm:pr-[9px] sm:pl-4 sm:text-std-title kids:gap-1 kids:rounded-kids kids:border-3 kids:pr-[14px] kids:sm:gap-3 kids:border-kids-line kids:text-kids-title kids:shadow-kids-box ${look}`}
    >
      {name}
      <span
        className={`flex size-[22px] items-center justify-center rounded-full sm:size-[30px] kids:size-4 ${
          selected
            ? ''
            : 'bg-accent text-on-accent kids:bg-transparent kids:text-current'
        }`}
      >
        {selected ? (
          <Icon name="check" size={16} />
        ) : (
          <>
            <Icon
              name="arrow-right"
              className="size-[14px] sm:size-[18px] kids:hidden"
            />
            <Icon
              name="river-chevron"
              size={16}
              className="hidden kids:block"
            />
          </>
        )}
      </span>
    </button>
  );
}

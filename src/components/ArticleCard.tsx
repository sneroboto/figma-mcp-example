interface ArticleCardProps {
  title: string;
  category: string;
  date: string;
  imageUrl: string;
  className?: string;
}

export default function ArticleCard({
  title,
  category,
  date,
  imageUrl,
  className = "",
}: ArticleCardProps) {
  return (
    <div
      className={`basis-0 content-stretch flex flex-col gap-3 grow items-start justify-start min-h-px min-w-px relative shrink-0 ${className}`}
      data-name="Article List Item"
    >
      <div
        className="bg-center bg-cover bg-no-repeat h-[225.001px] relative rounded-[8px] shrink-0 w-full"
        data-name="Article Image"
        style={{ backgroundImage: `url('${imageUrl}')` }}
      >
        <div
          aria-hidden="true"
          className="absolute border-[1.5px] border-[rgba(0,0,0,0)] border-solid inset-0 pointer-events-none rounded-[8px]"
        />
      </div>

      <div
        className="content-stretch flex flex-col gap-2 items-start justify-start leading-[0] relative shrink-0 w-full"
        data-name="Container"
      >
        <div className="-webkit-box css-l763oq font-['Public_Sans:Bold',_sans-serif] font-bold overflow-ellipsis overflow-hidden relative shrink-0 text-[#e4dad7] text-[17px] tracking-[-0.085px] w-full">
          <p className="leading-[24px]">{title}</p>
        </div>

        <div className="font-['Public_Sans:Medium',_sans-serif] font-medium overflow-ellipsis overflow-hidden relative shrink-0 text-[#ff5733] text-[13px] text-nowrap w-full">
          <p className="[text-overflow:inherit] [text-wrap-mode:inherit]\' [white-space-collapse:inherit] leading-[16px] overflow-inherit">
            {category}
          </p>
        </div>

        <div className="font-['Public_Sans:Regular',_sans-serif] font-normal overflow-ellipsis overflow-hidden relative shrink-0 text-[13px] text-[rgba(235,213,209,0.62)] text-nowrap tracking-[-0.065px] w-full">
          <p className="[text-overflow:inherit] [text-wrap-mode:inherit]\' [white-space-collapse:inherit] leading-[16px] overflow-inherit">
            {date}
          </p>
        </div>
      </div>
    </div>
  );
}

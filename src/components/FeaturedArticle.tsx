interface FeaturedArticleProps {
  title: string;
  category: string;
  date: string;
  imageUrl: string;
  className?: string;
}

export default function FeaturedArticle({
  title,
  category,
  date,
  imageUrl,
  className = "",
}: FeaturedArticleProps) {
  return (
    <div
      className={`bg-[#0d0402] box-border content-stretch flex flex-col gap-6 items-start justify-start px-0 py-6 relative shrink-0 w-full z-[3] ${className}`}
      data-name="Large Featured Article Card"
      data-node-id="29:1825"
    >
      <div
        className="bg-center bg-cover bg-no-repeat h-[504.002px] relative rounded-[8px] shrink-0 w-full"
        data-name="Featured Article Image"
        data-node-id="29:1831"
        style={{ backgroundImage: `url('${imageUrl}')` }}
      >
        <div
          aria-hidden="true"
          className="absolute border-[1.5px] border-[rgba(0,0,0,0)] border-solid inset-0 pointer-events-none rounded-[8px]"
        />
      </div>

      <div
        className="content-stretch flex flex-col gap-3 items-start justify-start leading-[0] relative shrink-0 w-full"
        data-name="News article"
        data-node-id="29:1827"
      >
        <div
          className="font-['Roboto_Serif:Bold',_sans-serif] font-bold relative shrink-0 text-[#e4dad7] text-[48px] tracking-[-0.96px] w-full"
          data-node-id="29:1828"
          style={{ fontVariationSettings: "'GRAD' 0, 'wdth' 100" }}
        >
          <p className="leading-[52px]">{title}</p>
        </div>

        <div
          className="font-['Public_Sans:Medium',_sans-serif] font-medium overflow-ellipsis overflow-hidden relative shrink-0 text-[#ff5733] text-[15px] text-nowrap w-full"
          data-node-id="29:1829"
        >
          <p className="[text-overflow:inherit] [text-wrap-mode:inherit]\' [white-space-collapse:inherit] leading-[20px] overflow-inherit">
            {category}
          </p>
        </div>

        <div
          className="font-['Public_Sans:Regular',_sans-serif] font-normal overflow-ellipsis overflow-hidden relative shrink-0 text-[15px] text-[rgba(235,213,209,0.62)] text-nowrap tracking-[-0.075px] w-full"
          data-node-id="29:1830"
        >
          <p className="[text-overflow:inherit] [text-wrap-mode:inherit]\' [white-space-collapse:inherit] leading-[20px] overflow-inherit">
            {date}
          </p>
        </div>
      </div>
    </div>
  );
}

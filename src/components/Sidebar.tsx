interface TrendingArticle {
  title: string;
  imageUrl: string;
  rank: number;
}

interface FeaturedContent {
  title: string;
  description: string;
  imageUrl: string;
}

interface SidebarProps {
  trendingArticles: TrendingArticle[];
  featuredContent: FeaturedContent;
  className?: string;
}

export default function Sidebar({
  trendingArticles,
  featuredContent,
  className = "",
}: SidebarProps) {
  const imgDivider =
    "http://localhost:3845/assets/d5619d499679351ac9729018cac47beea4a0e1a4.svg";

  return (
    <div
      className={`content-stretch flex flex-col isolate items-start justify-start overflow-clip relative shrink-0 w-80 z-[1] ${className}`}
      data-name="Sidebar"
      data-node-id="29:1246"
    >
      {/* Trending Now Section */}
      <div
        className="bg-[#0d0402] box-border content-stretch flex flex-col gap-4 items-start justify-start px-0 py-6 relative shrink-0 w-full z-[2]"
        data-name="Article Side Panel List"
        data-node-id="29:1604"
      >
        <div
          className="-webkit-box css-il0knp font-['Roboto_Serif:Bold',_sans-serif] font-bold leading-[0] min-w-full overflow-ellipsis overflow-hidden relative shrink-0 text-[#e4dad7] text-[28px] tracking-[-0.56px]"
          data-node-id="29:1605"
          style={{
            width: "min-content",
            fontVariationSettings: "'GRAD' 0, 'wdth' 100",
          }}
        >
          <p className="leading-[32px]">Trending Now</p>
        </div>

        {trendingArticles.map((article, index) => (
          <div
            key={index}
            className="box-border content-stretch flex gap-4 items-start justify-start pb-0 pt-4 px-0 relative shrink-0 w-full"
            data-name="Article List Item"
          >
            <div
              aria-hidden="true"
              className="absolute border-[1.5px_0px_0px] border-[rgba(182,151,145,0.2)] border-solid inset-0 pointer-events-none"
            />
            <div
              className="basis-0 content-stretch flex font-bold gap-2 grow h-14 items-start justify-start leading-[0] min-h-px min-w-px relative shrink-0 text-[#e4dad7]"
              data-name="textContent"
            >
              <div
                className="flex flex-col font-['Roboto_Serif:Bold',_sans-serif] justify-end overflow-ellipsis overflow-hidden relative shrink-0 text-[48px] text-center text-nowrap tracking-[-0.96px] w-10"
                style={{ fontVariationSettings: "'GRAD' 0, 'wdth' 100" }}
              >
                <p className="[text-overflow:inherit] [text-wrap-mode:inherit]\' [white-space-collapse:inherit] leading-[52px] overflow-inherit">
                  {article.rank}
                </p>
              </div>
              <div className="-webkit-box basis-0 css-2ghw89 font-['Public_Sans:Bold',_sans-serif] grow min-h-px min-w-px overflow-ellipsis overflow-hidden relative shrink-0 text-[17px] tracking-[-0.085px]">
                <p className="leading-[24px]">{article.title}</p>
              </div>
            </div>
            <div
              className="bg-center bg-cover bg-no-repeat h-[76px] relative rounded-[8px] shrink-0 w-[127px]"
              data-name="Trending Article Image"
              style={{ backgroundImage: `url('${article.imageUrl}')` }}
            >
              <div
                aria-hidden="true"
                className="absolute border-[1.5px] border-[rgba(0,0,0,0)] border-solid inset-0 pointer-events-none rounded-[8px]"
              />
            </div>
          </div>
        ))}

        <div
          className="absolute bottom-0 h-0 left-0 right-0"
          data-name="divider"
        >
          <div className="absolute bottom-[-0.75px] left-0 right-0 top-[-0.75px]">
            <img
              alt=""
              className="block max-w-none size-full"
              src={imgDivider}
            />
          </div>
        </div>
      </div>

      {/* Featured Content Section */}
      <div
        className="bg-[#0d0402] box-border content-stretch flex flex-col gap-6 items-start justify-start px-0 py-6 relative shrink-0 w-full z-[1]"
        data-name="Article Side Panel Featured Card"
        data-node-id="29:1595"
      >
        <div
          className="content-stretch flex flex-col gap-3 items-start justify-start relative shrink-0 w-full"
          data-name="Frame"
          data-node-id="29:1596"
        >
          <div
            className="bg-center bg-cover bg-no-repeat h-[400px] relative rounded-[8px] shrink-0 w-full"
            data-name="Featured Content Image"
            style={{ backgroundImage: `url('${featuredContent.imageUrl}')` }}
          >
            <div
              aria-hidden="true"
              className="absolute border-[1.5px] border-[rgba(0,0,0,0)] border-solid inset-0 pointer-events-none rounded-[8px]"
            />
          </div>

          <div
            className="content-stretch flex flex-col gap-2 items-start justify-start relative shrink-0 w-full"
            data-name="Frame"
            data-node-id="29:1598"
          >
            <div
              className="content-stretch flex flex-col gap-1 items-start justify-start relative shrink-0 w-full"
              data-name="Frame"
              data-node-id="29:1599"
            >
              <div
                className="-webkit-box css-il0knp font-['Roboto_Serif:Bold',_sans-serif] font-bold leading-[0] overflow-ellipsis overflow-hidden relative shrink-0 text-[#e4dad7] text-[28px] tracking-[-0.56px] w-full"
                data-node-id="29:1600"
                style={{ fontVariationSettings: "'GRAD' 0, 'wdth' 100" }}
              >
                <p className="leading-[32px]">{featuredContent.title}</p>
              </div>
            </div>
            <div
              className="-webkit-box css-9by50k font-['Public_Sans:Regular',_sans-serif] font-normal leading-[0] overflow-ellipsis overflow-hidden relative shrink-0 text-[15px] text-[rgba(235,213,209,0.62)] tracking-[-0.075px] w-full"
              data-node-id="29:1601"
            >
              <p className="leading-[20px]">{featuredContent.description}</p>
            </div>
          </div>
        </div>

        <div
          className="absolute bottom-0 h-0 left-0 right-0"
          data-name="divider"
          data-node-id="29:1602"
        >
          <div className="absolute bottom-[-0.75px] left-0 right-0 top-[-0.75px]">
            <img
              alt=""
              className="block max-w-none size-full"
              src={imgDivider}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

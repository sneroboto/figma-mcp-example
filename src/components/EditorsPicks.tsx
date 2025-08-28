import ArticleCard from "./ArticleCard";

interface Article {
  title: string;
  category: string;
  date: string;
  imageUrl: string;
}

interface EditorsPicksProps {
  articles: Article[];
  className?: string;
}

export default function EditorsPicks({
  articles,
  className = "",
}: EditorsPicksProps) {
  const imgDivider =
    "http://localhost:3845/assets/5f39746f93e5bd6803ce09b78c5f98a63b98f8ee.svg";
  const imgArrowRight =
    "http://localhost:3845/assets/fb7f6ab497b737393cc05b00be0223c824560293.svg";

  return (
    <div
      className={`bg-[#0d0402] box-border content-stretch flex flex-col gap-4 items-start justify-start px-0 py-8 relative shrink-0 w-full z-[1] ${className}`}
      data-name="4x2 Article Card Grid"
      data-node-id="29:1662"
    >
      <div
        className="h-0 relative shrink-0 w-full"
        data-name="divider"
        data-node-id="29:1663"
      >
        <div className="absolute bottom-[-0.75px] left-0 right-0 top-[-0.75px]">
          <img alt="" className="block max-w-none size-full" src={imgDivider} />
        </div>
      </div>

      <div
        className="content-stretch flex items-baseline justify-between relative shrink-0 w-full"
        data-name="Container"
        data-node-id="29:1664"
      >
        <div
          className="basis-0 font-['Roboto_Serif:Bold',_sans-serif] font-bold grow leading-[0] min-h-px min-w-px relative shrink-0 text-[#e4dad7] text-[28px] tracking-[-0.56px]"
          data-node-id="29:1665"
          style={{ fontVariationSettings: "'GRAD' 0, 'wdth' 100" }}
        >
          <p className="leading-[32px]">{`Editor's Picks`}</p>
        </div>
        <div
          className="content-stretch flex gap-1 items-center justify-start relative shrink-0"
          data-name="Link"
          data-node-id="29:1776"
        >
          <div
            className="font-['Public_Sans:Medium',_sans-serif] font-medium leading-[0] relative shrink-0 text-[#ff5733] text-[15px] text-nowrap"
            data-node-id="29:1777"
          >
            <p className="leading-[20px] whitespace-pre">See all</p>
          </div>
          <div
            className="relative shrink-0 size-4"
            data-name="arrow-right"
            data-node-id="29:1780"
          >
            <img
              alt="Arrow Right"
              className="block max-w-none size-full"
              src={imgArrowRight}
            />
          </div>
        </div>
      </div>

      {/* First row of articles */}
      <div
        className="box-border content-stretch flex gap-6 items-start justify-start pb-4 pt-0 px-0 relative shrink-0 w-full"
        data-name="articles"
        data-node-id="29:1667"
      >
        {articles.slice(0, 4).map((article, index) => (
          <ArticleCard
            key={index}
            title={article.title}
            category={article.category}
            date={article.date}
            imageUrl={article.imageUrl}
          />
        ))}
      </div>

      {/* Second row of articles */}
      <div
        className="content-stretch flex gap-6 items-start justify-start relative shrink-0 w-full"
        data-name="articles"
        data-node-id="29:1672"
      >
        {articles.slice(4, 8).map((article, index) => (
          <ArticleCard
            key={index + 4}
            title={article.title}
            category={article.category}
            date={article.date}
            imageUrl={article.imageUrl}
          />
        ))}
      </div>
    </div>
  );
}

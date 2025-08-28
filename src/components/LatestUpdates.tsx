import ArticleCard from "./ArticleCard";

interface Article {
  title: string;
  category: string;
  date: string;
  imageUrl: string;
}

interface LatestUpdatesProps {
  articles: Article[];
  className?: string;
}

export default function LatestUpdates({
  articles,
  className = "",
}: LatestUpdatesProps) {
  const imgDivider =
    "http://localhost:3845/assets/5f39746f93e5bd6803ce09b78c5f98a63b98f8ee.svg";

  return (
    <div
      className={`bg-[#0d0402] box-border content-stretch flex flex-col gap-4 items-start justify-start px-0 py-8 relative shrink-0 w-full z-[2] ${className}`}
      data-name="3 Article Card Carousel"
      data-node-id="29:1782"
    >
      <div
        className="h-0 relative shrink-0 w-full"
        data-name="divider"
        data-node-id="29:1783"
      >
        <div className="absolute bottom-[-0.75px] left-0 right-0 top-[-0.75px]">
          <img alt="" className="block max-w-none size-full" src={imgDivider} />
        </div>
      </div>

      <div
        className="font-['Roboto_Serif:Bold',_sans-serif] font-bold leading-[0] relative shrink-0 text-[#e4dad7] text-[28px] tracking-[-0.56px] w-full"
        data-node-id="29:1784"
        style={{ fontVariationSettings: "'GRAD' 0, 'wdth' 100" }}
      >
        <p className="leading-[32px]">Latest Updates</p>
      </div>

      <div
        className="content-stretch flex gap-6 items-start justify-start relative shrink-0 w-full"
        data-name="articles"
        data-node-id="29:1785"
      >
        {articles.slice(0, 3).map((article, index) => (
          <ArticleCard
            key={index}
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

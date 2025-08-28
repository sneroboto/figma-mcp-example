import Header from "./Header";
import FeaturedArticle from "./FeaturedArticle";
import LatestUpdates from "./LatestUpdates";
import EditorsPicks from "./EditorsPicks";
import Sidebar from "./Sidebar";
import Footer from "./Footer";

// Sample data - in a real app this would come from an API
const sampleData = {
  featuredArticle: {
    title: "AI Revolution: How Machines Are Transforming Our World",
    category: "Technology, Innovation",
    date: "October 15, 2023",
    imageUrl:
      "http://localhost:3845/assets/27ebfa5a0a1c153e133b47dec36fa633ea4fcda6.png",
  },
  latestUpdates: [
    {
      title: "Election 2024: Key Candidates and Their Policies",
      category: "Politics",
      date: "October 14, 2023",
      imageUrl:
        "http://localhost:3845/assets/cb6fb36ba5e3bb304641b57aec803c47a1a3205b.png",
    },
    {
      title: "New Breakthrough in Cancer Research",
      category: "Health",
      date: "October 13, 2023",
      imageUrl:
        "http://localhost:3845/assets/520ecc0b9ec8d54e401ac1ade93f0d592b86aab3.png",
    },
    {
      title: "Global Summit: Leaders Unite for Climate Action",
      category: "World",
      date: "October 12, 2023",
      imageUrl:
        "http://localhost:3845/assets/10fac1a7daabf056c55a9b8ba10160fb73b12910.png",
    },
  ],
  editorsPicks: [
    {
      title: "Stock Market Today: What Investors Need to Know",
      category: "Business",
      date: "October 11, 2023",
      imageUrl:
        "http://localhost:3845/assets/4f771df7d9b56e163e69e83cc409ded497ab2ef3.png",
    },
    {
      title: "Exploring the Depths of the Ocean: New Discoveries",
      category: "Science",
      date: "October 10, 2023",
      imageUrl:
        "http://localhost:3845/assets/4d57b8e9c4454dc276e476b31cf3fd49bbea2a3f.png",
    },
    {
      title: "Championship Highlights: The Best Moments",
      category: "Sports",
      date: "October 9, 2023",
      imageUrl:
        "http://localhost:3845/assets/5e9f99db0fa4235f66f9182eb8ab7251d794d36b.png",
    },
    {
      title: "Film Festival: Top Picks and Surprises",
      category: "Entertainment",
      date: "October 8, 2023",
      imageUrl:
        "http://localhost:3845/assets/198f52dfc798adbc9325b355759a876d4bbb2ab1.png",
    },
    {
      title: "Gadget Review: The Latest Tech Innovations",
      category: "Technology",
      date: "October 7, 2023",
      imageUrl:
        "http://localhost:3845/assets/ca1a0490ad647950eb1d8d0a4173f0bb65bd14e5.png",
    },
    {
      title: "Nutrition Myths Debunked: What You Need to Know",
      category: "Health",
      date: "October 6, 2023",
      imageUrl:
        "http://localhost:3845/assets/35d6b29566cf07980586bef4acb5587dd4d2c33b.png",
    },
    {
      title: "Cultural Festival: A Celebration of Diversity",
      category: "World",
      date: "October 5, 2023",
      imageUrl:
        "http://localhost:3845/assets/751316288c7adf94e044aee3f6583c2bcbc0cff8.png",
    },
    {
      title: "Debate Night: Key Moments and Takeaways",
      category: "Politics",
      date: "October 4, 2023",
      imageUrl:
        "http://localhost:3845/assets/f69af4c2c7c6dda2394947205f1419bd2504dadb.png",
    },
  ],
  trendingArticles: [
    {
      title: "AI Revolution: How Machines Are Transforming Our World",
      imageUrl:
        "http://localhost:3845/assets/85d17065afbc966cb9f1e27f9e0c7746d80b4b4e.png",
      rank: 1,
    },
    {
      title: "Election 2024: Key Candidates and Their Policies",
      imageUrl:
        "http://localhost:3845/assets/1aa1b5d9f751bffc04092b7b5688ba2e18283b2b.png",
      rank: 2,
    },
    {
      title: "New Breakthrough in Cancer Research",
      imageUrl:
        "http://localhost:3845/assets/87d4d65cbdd884a3d3cc2deeac4f250a52a49487.png",
      rank: 3,
    },
    {
      title: "Global Summit: Leaders Unite for Climate Action",
      imageUrl:
        "http://localhost:3845/assets/e46d056ce3f5ffb7c7f07eaef08171a266b91627.png",
      rank: 4,
    },
    {
      title: "Stock Market Today: What Investors Need to Know",
      imageUrl:
        "http://localhost:3845/assets/ded9a1667aeee4e2313f005e842068ce8a98f8c7.png",
      rank: 5,
    },
  ],
  featuredContent: {
    title: "Special Report: The Future of Renewable Energy",
    description:
      "An in-depth look at how renewable energy is shaping the future of global power.",
    imageUrl:
      "http://localhost:3845/assets/4d0241dc2fc5195438a9555bfde19ca97ea902f4.png",
  },
};

export default function NewsPage() {
  return (
    <div
      className="bg-[#0d0402] box-border content-stretch flex flex-col isolate items-start justify-start px-12 py-0 relative size-full"
      data-name="News Page"
    >
      <Header />

      <div
        className="content-stretch flex gap-12 isolate items-start justify-start overflow-clip relative shrink-0 w-full z-[2]"
        data-name="Container"
      >
        {/* Main Content */}
        <div
          className="basis-0 content-stretch flex flex-col grow isolate items-start justify-start min-h-px min-w-px overflow-clip relative shrink-0 z-[2]"
          data-name="Main Content"
        >
          <FeaturedArticle
            title={sampleData.featuredArticle.title}
            category={sampleData.featuredArticle.category}
            date={sampleData.featuredArticle.date}
            imageUrl={sampleData.featuredArticle.imageUrl}
          />

          <LatestUpdates articles={sampleData.latestUpdates} />

          <EditorsPicks articles={sampleData.editorsPicks} />
        </div>

        {/* Sidebar */}
        <Sidebar
          trendingArticles={sampleData.trendingArticles}
          featuredContent={sampleData.featuredContent}
        />
      </div>

      <Footer />
    </div>
  );
}

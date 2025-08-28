interface HeaderProps {
  className?: string;
}

export default function Header({ className = "" }: HeaderProps) {
  // Image assets from Figma
  const imgMenu =
    "http://localhost:3845/assets/142b014e2af0c5bb21fdea9a56c9ddf6262a59e0.svg";
  const imgChevronDown =
    "http://localhost:3845/assets/eda9c995b44e6f2c9503a4899b56a1032d404e31.svg";
  const imgSearch =
    "http://localhost:3845/assets/adb9d57b6c151edf306ca204b2c18da391a2fb6d.svg";
  const imgDivider =
    "http://localhost:3845/assets/0a49a3b71b94ed58bc507b6e87bf9df293cf6575.svg";

  const categories = [
    "World",
    "Politics",
    "Business",
    "Technology",
    "Health",
    "Science",
    "Sports",
    "Entertainment",
  ];

  return (
    <div
      className={`bg-[#0d0402] box-border content-stretch flex items-center justify-start px-0 py-4 relative shrink-0 w-full z-[3] ${className}`}
      data-name="News Media Header Nav Bar"
      data-node-id="29:1832"
    >
      <div
        className="basis-0 content-stretch flex gap-8 grow items-center justify-start min-h-px min-w-px relative shrink-0"
        data-name="Navbar"
        data-node-id="29:1833"
      >
        <div
          className="content-stretch flex gap-4 items-center justify-start relative shrink-0"
          data-name="logo"
          data-node-id="29:1834"
        >
          <div
            className="relative shrink-0 size-6"
            data-name="menu"
            data-node-id="29:1930"
          >
            <img
              alt="Menu"
              className="block max-w-none size-full"
              src={imgMenu}
            />
          </div>
          <div
            className="content-stretch flex gap-1 items-center justify-center relative shrink-0"
            data-name="logo"
            data-node-id="29:1927"
          >
            <div
              className="font-['Hepta_Slab:ExtraBold',_sans-serif] font-extrabold leading-[0] relative shrink-0 text-[#e4dad7] text-[24px] text-nowrap tracking-[-0.24px]"
              data-node-id="29:1928"
            >
              <p className="leading-none whitespace-pre">DailyBuzz</p>
            </div>
          </div>
        </div>

        <div
          className="basis-0 content-stretch flex gap-4 grow items-center justify-center min-h-px min-w-px overflow-clip relative shrink-0"
          data-name="Link Group"
          data-node-id="29:1837"
        >
          {categories.map((category, index) => (
            <div
              key={category}
              className="content-stretch flex gap-1 items-center justify-start relative shrink-0"
              data-name={`categoryLink${index + 1}`}
            >
              <div className="font-['Public_Sans:Medium',_sans-serif] font-medium leading-[0] relative shrink-0 text-[#e4dad7] text-[15px] text-nowrap">
                <p className="leading-[20px] whitespace-pre">{category}</p>
              </div>
              <div
                className="relative shrink-0 size-4"
                data-name="chevron-down"
              >
                <img
                  alt="Chevron Down"
                  className="block max-w-none size-full"
                  src={imgChevronDown}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-row items-center self-stretch">
        <div
          className="box-border content-stretch flex font-['Public_Sans:Medium',_sans-serif] font-medium gap-6 h-full items-center justify-end leading-[0] px-8 py-0 relative shrink-0 text-[#ff5733] text-[15px] text-nowrap"
          data-name="links"
          data-node-id="29:1846"
        >
          <div className="relative shrink-0" data-node-id="29:1847">
            <p className="leading-[20px] text-nowrap whitespace-pre">
              Subscribe
            </p>
          </div>
          <div className="relative shrink-0" data-node-id="29:1848">
            <p className="leading-[20px] text-nowrap whitespace-pre">Log In</p>
          </div>
        </div>
      </div>

      <div
        className="relative shrink-0 size-6"
        data-name="search"
        data-node-id="29:1852"
      >
        <img
          alt="Search"
          className="block max-w-none size-full"
          src={imgSearch}
        />
      </div>

      <div
        className="absolute bottom-0 h-0 left-[-96px] right-[-96px]"
        data-name="divider"
        data-node-id="29:1850"
      >
        <div className="absolute bottom-[-0.75px] left-0 right-0 top-[-0.75px]">
          <img alt="" className="block max-w-none size-full" src={imgDivider} />
        </div>
      </div>
    </div>
  );
}

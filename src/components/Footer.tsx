interface FooterProps {
  className?: string;
}

export default function Footer({ className = "" }: FooterProps) {
  // Image assets from Figma
  const imgFacebook =
    "http://localhost:3845/assets/e9d9fc716051274fb7449fca48fb3b3f6bc13bb4.svg";
  const imgInstagram =
    "http://localhost:3845/assets/38fda5eb6d70d734b8c29a2704f2dd45cb3afb26.svg";
  const imgTwitter =
    "http://localhost:3845/assets/ae296e7ec1dc384d8a803453f749c10f8954a060.svg";

  const footerSections = [
    {
      title: "Company",
      links: ["About Us", "Careers", "Press"],
    },
    {
      title: "Legal",
      links: ["Terms of Service", "Privacy Policy", "Cookie Policy"],
    },
    {
      title: "Connect",
      links: ["Contact Us", "Advertise", "Feedback"],
    },
  ];

  return (
    <div
      className={`bg-[#0d0402] content-stretch flex flex-col items-center justify-start overflow-clip relative shrink-0 w-full z-[1] ${className}`}
      data-name="News Footer"
      data-node-id="29:1526"
    >
      {/* Newsletter Signup Section */}
      <div
        className="box-border content-stretch flex flex-col gap-6 items-center justify-center p-[96px] relative shrink-0 w-full"
        data-name="heading"
        data-node-id="29:1527"
      >
        <div
          aria-hidden="true"
          className="absolute border-[0px_0px_1.5px] border-[rgba(182,151,145,0.2)] border-solid inset-0 pointer-events-none"
        />
        <div
          className="content-stretch flex flex-col gap-2 items-start justify-start leading-[0] relative shrink-0 text-[#e4dad7] text-center"
          data-name="Container"
          data-node-id="29:1528"
        >
          <div
            className="font-['Roboto_Serif:Bold',_sans-serif] font-bold relative shrink-0 text-[20px] tracking-[-0.4px] w-[400px]"
            data-node-id="29:1529"
            style={{ fontVariationSettings: "'GRAD' 0, 'wdth' 100" }}
          >
            <p className="leading-[24px]">Stay Informed with DailyBuzz</p>
          </div>
          <div
            className="font-['Public_Sans:Regular',_sans-serif] font-normal relative shrink-0 text-[15px] tracking-[-0.075px] w-[400px]"
            data-node-id="29:1530"
          >
            <p className="leading-[20px]">
              Subscribe to our newsletter for the latest updates.
            </p>
          </div>
        </div>

        <div
          className="content-stretch flex gap-3 items-start justify-start relative shrink-0 w-[400px]"
          data-name="Container"
          data-node-id="29:1531"
        >
          <div
            className="basis-0 bg-[rgba(224,191,184,0.12)] box-border content-stretch flex gap-2 grow items-center justify-start min-h-px min-w-px px-3 py-2 relative rounded-[8px] shrink-0"
            data-name="inputStandard"
            data-node-id="29:1593"
          >
            <div
              aria-hidden="true"
              className="absolute border-[1.5px] border-[rgba(255,255,255,0)] border-solid inset-0 pointer-events-none rounded-[8px]"
            />
            <div
              className="basis-0 font-['Public_Sans:Regular',_sans-serif] font-normal grow leading-[0] min-h-px min-w-px overflow-ellipsis overflow-hidden relative shrink-0 text-[15px] text-[rgba(235,213,209,0.4)] text-nowrap tracking-[-0.075px]"
              data-node-id="29:1594"
            >
              <p className="[text-overflow:inherit] [text-wrap-mode:inherit]\' [white-space-collapse:inherit] leading-[20px] overflow-inherit">
                Email address
              </p>
            </div>
          </div>
          <div
            className="bg-[#ff5733] box-border content-stretch flex items-center justify-center px-4 py-2 relative rounded-[8px] shrink-0"
            data-name="buttonFilledStandard"
            data-node-id="29:1590"
          >
            <div
              className="font-['Public_Sans:Medium',_sans-serif] font-medium leading-[0] relative shrink-0 text-[#050100] text-[15px] text-nowrap"
              data-node-id="29:1591"
            >
              <p className="leading-[20px] whitespace-pre">Subscribe</p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Links Section */}
      <div
        className="box-border content-stretch flex h-64 items-start justify-between pb-24 pt-6 px-0 relative shrink-0 w-full"
        data-name="pageLinks"
        data-node-id="29:1534"
      >
        <div
          className="content-stretch flex gap-1 h-8 items-center justify-center relative shrink-0"
          data-name="logo"
          data-node-id="29:1587"
        >
          <div
            className="font-['Hepta_Slab:ExtraBold',_sans-serif] font-extrabold leading-[0] relative shrink-0 text-[#e4dad7] text-[24px] text-nowrap tracking-[-0.24px]"
            data-node-id="29:1588"
          >
            <p className="leading-none whitespace-pre">DailyBuzz</p>
          </div>
        </div>

        <div
          className="content-stretch flex gap-3 items-start justify-start relative shrink-0"
          data-name="Container"
          data-node-id="29:1536"
        >
          <div
            className="relative shrink-0 size-6"
            data-name="facebook"
            data-node-id="29:1537"
          >
            <img
              alt="Facebook"
              className="block max-w-none size-full"
              src={imgFacebook}
            />
          </div>
          <div
            className="relative shrink-0 size-6"
            data-name="instagram"
            data-node-id="29:1539"
          >
            <img
              alt="Instagram"
              className="block max-w-none size-full"
              src={imgInstagram}
            />
          </div>
          <div
            className="relative shrink-0 size-6"
            data-name="twitter"
            data-node-id="29:1541"
          >
            <img
              alt="Twitter"
              className="block max-w-none size-full"
              src={imgTwitter}
            />
          </div>
        </div>

        <div
          className="absolute content-stretch flex gap-12 items-start justify-start left-1/2 top-6 translate-x-[-50%]"
          data-name="Footer"
          data-node-id="29:1543"
        >
          {footerSections.map((section, index) => (
            <div
              key={section.title}
              className="content-stretch flex flex-col font-['Public_Sans:Medium',_sans-serif] font-medium gap-2 items-start justify-center leading-[0] relative shrink-0 text-[15px] w-[200px]"
              data-name="footerLinkColumn"
            >
              <div className="relative shrink-0 text-[#e4dad7] w-full">
                <p className="leading-[20px]">{section.title}</p>
              </div>
              {section.links.map((link) => (
                <div
                  key={link}
                  className="relative shrink-0 text-[rgba(235,213,209,0.62)] w-full"
                >
                  <p className="leading-[20px]">{link}</p>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

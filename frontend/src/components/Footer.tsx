const footerColumns = [
  {
    title: 'About',
    links: ['Company', 'Leadership', 'Press', 'Careers'],
  },
  {
    title: 'Help',
    links: ['Help Center', 'Support Team', 'Community', 'FAQs'],
  },
  {
    title: 'Menu',
    links: ['Men', 'Women', 'Children', 'Popular'],
  },
  {
    title: 'Company',
    links: ['About Zayra', 'Contact', 'News & Blogs'],
  },
]

const socialLinks = [
  { name: 'Facebook', icon: '/Social-icon/facebook.png' },
  { name: 'Instagram', icon: '/Social-icon/instagram.png' },
  { name: 'LinkedIn', icon: '/Social-icon/linkedin.png' },
  { name: 'Twitter', icon: '/Social-icon/twitter.png' },
]

export default function Footer() {
  return (
    <footer className="w-full border-t border-[#ececec] bg-[#f8f9f9] text-[#1b1d38]">
      <div className="mx-auto max-w-[1600px] px-[clamp(16px,2.75vw,40px)] py-6">
        <div className="grid grid-cols-1 gap-8 pb-8 md:grid-cols-[1.25fr_repeat(4,1fr)] md:gap-7">
          <div>
            <img
              src="/zayra-logo.svg"
              alt="Zayra"
              className="h-[58px] w-[88px] object-contain object-left"
            />
            <p className="mt-3 max-w-[205px] text-[11px] leading-[18px] text-[#313650]">
              Seamless transactions, personalized
              <br className="hidden sm:block" />
              insights, and innovative solutions for a
              <br className="hidden sm:block" />
              smarter tomorrow.
            </p>

            <div className="mt-3 flex items-center gap-2.5">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href="#"
                  aria-label={social.name}
                  className="flex h-[34px] w-[34px] items-center justify-center rounded-full border border-[#dde1e5] bg-white transition hover:-translate-y-0.5"
                >
                  <img
                    src={social.icon}
                    alt=""
                    className="h-[15px] w-[15px] object-contain"
                  />
                </a>
              ))}
            </div>
          </div>

          {footerColumns.map((column) => (
            <div key={column.title}>
              <h3 className="text-[12px] font-bold">{column.title}</h3>
              <ul className="mt-4 space-y-[10px]">
                {column.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-[11px] text-[#313650] transition hover:text-black"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between border-t border-[#e4e6e8] pt-5 text-[10px] text-[#313650]">
          <p>Copyright @ 2025 Zayra All Rights Reserved.</p>
          <a href="#" className="transition hover:text-black">Privacy Policy</a>
        </div>
      </div>
    </footer>
  )
}

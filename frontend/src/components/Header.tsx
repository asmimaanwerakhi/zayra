import loginIcon from '../assets/header-icons/login.png'
import bagIcon from '../assets/header-icons/shopping-bag-cart-icon.png'
import searchIcon from '../assets/header-icons/search-interface-symbol.png'
import { Link } from 'react-router-dom'

const topLinks = ['About Us', 'Blog', 'FAQ']
const categoryLinks = ['Clothing', 'New Arrivals', 'Sales', 'Men', 'Women', "Kid's", 'Brand', 'Shopping']

export default function Header() {
  return (
    <header className="w-full bg-[#f4f4f4] text-[#1b1d38]">
      <div>
        <div className="mx-auto flex h-[68px] max-w-[1600px] items-center justify-between px-[clamp(16px,2.75vw,40px)]">
          <a href="#" aria-label="Zayra home" className="flex items-center">
            <img
              src="/zayra-logo.svg"
              alt="Zayra"
              className="h-[58px] w-[88px] object-contain"
            />
          </a>

          <nav aria-label="Utility navigation" className="flex items-center gap-8">
            <div className="hidden items-center gap-8 md:flex">
              {topLinks.map((link) => (
                <a key={link} href="#" className="text-[12px] font-medium hover:text-black">
                  {link}
                </a>
              ))}
            </div>

            <div className="flex items-center gap-3">
              <Link to="/admin/login" aria-label="Admin login" className="flex h-[38px] w-[38px] cursor-pointer items-center justify-center rounded-full bg-white">
                <img src={loginIcon} alt="" className="h-[20px] w-[20px] object-contain" />
              </Link>
              <button type="button" aria-label="Shopping bag" className="flex h-[38px] w-[38px] cursor-pointer items-center justify-center rounded-full bg-white">
                <img src={bagIcon} alt="" className="h-[20px] w-[20px] object-contain" />
              </button>
            </div>
          </nav>
        </div>
      </div>

      <div>
        <div className="mx-auto flex h-[54px] max-w-[1600px] items-center px-[clamp(16px,2.75vw,40px)]">
          <div className="relative mr-8 hidden w-[290px] shrink-0 items-center md:flex">
            <input
              type="search"
              placeholder="Search Cloth"
              aria-label="Search cloth"
              className="h-[38px] w-full rounded-full bg-white px-5 pr-11 text-[12px] text-[#1b1d38] outline-none"
            />
            <img
              src={searchIcon}
              alt=""
              className="absolute right-4 h-[17px] w-[17px] object-contain"
            />
          </div>

          <nav aria-label="Categories" className="flex h-full flex-1 items-center justify-between gap-3 overflow-x-auto px-3">
            {categoryLinks.map((link) => (
              <a
                key={link}
                href="#"
                className={`shrink-0 text-[13px] font-medium hover:text-black ${
                  link === 'Clothing'
                    ? 'flex h-[38px] min-w-[136px] items-center justify-between rounded-full bg-white px-5'
                    : 'flex h-[38px] items-center justify-center rounded-full bg-white px-5'
                }`}
              >
                {link}
                {link === 'Clothing' && (
                  <svg
                    viewBox="0 0 20 20"
                    aria-hidden="true"
                    className="ml-3 h-[14px] w-[14px]"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  >
                    <path d="m5 7.5 5 5 5-5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </header>
  )
}

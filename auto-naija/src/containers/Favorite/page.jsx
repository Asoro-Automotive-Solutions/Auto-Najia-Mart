'use client'

import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { IoCarOutline } from 'react-icons/io5'
import { IoMdArrowBack, IoMdSearch, IoMdShare } from 'react-icons/io'
import { MdHomeFilled, MdOutlineShoppingCart } from 'react-icons/md'
import { CgProfile } from 'react-icons/cg'
import { FaHeart } from 'react-icons/fa'
import { BsShop } from 'react-icons/bs'
import { MdOutlineMessage } from 'react-icons/md'
import brakeImg from '../../assets/images/brakes.png'
import airFilterImg from '../../assets/images/air filter.png'
import shocksImg from '../../assets/images/shocks.png'
import plugsImg from '../../assets/images/plugs.png'

const items = [
  {
    title: 'OEM Brake Pad Set',
    subtitle: 'Front Axle, Ceramic Material',
    seller: 'Brake & Autoparts Lagos',
    fit1: 'Fits: Toyota Corolla 2018-2020, Toyota',
    fit2: 'Avalon 2019-2020',
    price: '₦37,000',
    image: brakeImg,
    isNew: true,
  },
  {
    title: 'Premium Air Filter',
    subtitle: 'Cabin Air Filter, Activated Carbon',
    seller: 'Auto Care Hub Abuja',
    fit1: 'Fits: Honda Accord 2013-2017, Honda',
    fit2: 'Civic 2016-2021',
    price: '₦12,500',
    image: airFilterImg,
    isNew: true,
  },
  {
    title: 'Rear Shock Absorber',
    subtitle: 'Gas-charged, Twin-tube design',
    seller: 'Genuine Parts NG',
    fit1: 'Fits: Nissan Altima 2013-2018',
    fit2: '',
    price: '₦45,000',
    image: shocksImg,
    isNew: false,
  },
  {
    title: 'Iridium Spark Plug Set (4pcs)',
    subtitle: 'Long-life Iridium Center Electrode',
    seller: 'Lagos Auto Spares',
    fit1: 'Universal fit for most modern 4-cylinder',
    fit2: 'engines.',
    price: '₦18,500',
    image: plugsImg,
    isNew: true,
  },
]

const Page = () => {
  const router = useRouter()

  return (
    <div
      className="favoritesPage"
      style={{
        minHeight: '100vh',
        backgroundColor: '#F5FAFF',
      }}
    >
      <header
        className="favoritesHeader"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          height: '64px',
          backgroundColor: '#FCF8FF',
          borderBottom: '1px solid #C8C4D9',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 24px',
          boxSizing: 'border-box',
          zIndex: 50,
        }}
      >
        <button
          type="button"
          className="favoritesMobileBack"
          onClick={() => router.back()}
          aria-label="Go back"
        >
          <IoMdArrowBack size={20} />
        </button>
        <div className="favoritesMobileTitle">Favourites</div>
        <button
          type="button"
          className="favoritesMobileShare"
          aria-label="Share favourites"
        >
          <IoMdShare size={20} />
        </button>
        <div
          className="favoritesDesktopBrand"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
          }}
        >
          <IoCarOutline size={24} color="#1A3C6E" />
          <div
            style={{
              color: '#1A3C6E',
              fontSize: '24px',
              fontWeight: 700,
              lineHeight: 1.2,
            }}
          >
            Auto-Naija Mart
          </div>
        </div>

        <nav
          className="favoritesNav"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '24px',
            color: '#474556',
            fontSize: '14px',
            fontWeight: 500,
          }}
        >
          <Link href="/market-home" style={{ color: 'inherit', textDecoration: 'none' }}>
            Home
          </Link>
          <Link href="/market-search" style={{ color: 'inherit', textDecoration: 'none' }}>
            Search
          </Link>
          <Link href="/chat-screens" style={{ color: 'inherit', textDecoration: 'none' }}>
            Chat
          </Link>
          <Link href="/orders" style={{ color: 'inherit', textDecoration: 'none' }}>
            Order
          </Link>
          <Link href="/profile" style={{ color: 'inherit', textDecoration: 'none' }}>
            Profile
          </Link>
        </nav>
      </header>

      <main
        className="favoritesMain"
        style={{
          paddingTop: '64px',
          minHeight: '100vh',
          boxSizing: 'border-box',
          paddingLeft: '24px',
          paddingRight: '24px',
          paddingBottom: '32px',
        }}
      >
        <div
          className="favoritesContainer"
          style={{
            maxWidth: '1176px',
            margin: '0 auto',
            paddingTop: '40px',
          }}
        >
          <div
            className="favoritesHeadingRow"
            style={{
              display: 'flex',
              alignItems: 'flex-end',
              justifyContent: 'space-between',
              gap: '16px',
              marginBottom: '20px',
            }}
          >
            <div
              style={{
                color: '#1B1A25',
                fontSize: '34px',
                fontWeight: 600,
                lineHeight: 1.2,
              }}
            >
              Favorites
            </div>
            <div
              style={{
                color: '#61646B',
                fontSize: '14px',
                fontWeight: 400,
                lineHeight: 1.2,
              }}
            >
              4 Items
            </div>
          </div>

          <div
            className="favoritesGrid"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
              gap: '24px',
            }}
          >
            {items.map((item) => (
              <article
                className="favoritesCard"
                key={item.title}
                style={{
                  width: '274px',
                  maxWidth: '100%',
                  height: '456px',
                  backgroundColor: '#FFFFFF',
                  border: '1px solid #C8C4D9',
                  borderRadius: '12px',
                  boxSizing: 'border-box',
                  display: 'flex',
                  flexDirection: 'column',
                  overflow: 'hidden',
                }}
              >
                <div
                  className="favoritesImageWrap"
                  style={{
                    width: '100%',
                    height: '192px',
                    backgroundColor: '#F6F1FF',
                    position: 'relative',
                    overflow: 'hidden',
                    flexShrink: 0,
                  }}
                >
                  <div
                    className="favoritesCardBody"
                    style={{
                      position: 'absolute',
                      top: '50%',
                      left: '50%',
                      width: '240px',
                      height: '130px',
                      transform: 'translate(-50%, -50%)',
                    }}
                  >
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      style={{ objectFit: 'cover' }}
                    />
                  </div>
                  {item.isNew && <div
                    className="favoritesFitBox"
                    style={{
                      position: 'absolute',
                      top: '8px',
                      left: '8px',
                      padding: '4px 8px',
                      borderRadius: '4px',
                      backgroundColor: '#1A3C6E',
                      color: '#FFFFFF',
                      fontSize: '11px',
                      fontWeight: 400,
                      lineHeight: 1,
                      zIndex: 1,
                    }}
                  >
                    NEW
                  </div>}
                  <div
                    className="favoritesHeart"
                    style={{
                      position: 'absolute',
                      top: '14px',
                      right: '14px',
                      color: '#BA1A1A',
                      zIndex: 2,
                    }}
                    aria-label="Favorited"
                  >
                    <FaHeart size={20} />
                  </div>
                </div>

                <div
                  className="favoritesDetails"
                  style={{
                    padding: '16px',
                    boxSizing: 'border-box',
                    display: 'flex',
                    flexDirection: 'column',
                    flex: 1,
                  }}
                >
                  <div
                    className="favoritesItemTitle"
                    style={{
                      width: '100%',
                      color: '#1B1A25',
                      fontSize: '16px',
                      fontWeight: 600,
                      lineHeight: 1.3,
                      textAlign: 'left',
                    }}
                  >
                    {item.title}
                  </div>

                  <div
                    className="favoritesItemSubtitle"
                    style={{
                      width: '100%',
                      marginTop: '6px',
                      color: '#61646B',
                      fontSize: '11px',
                      fontWeight: 400,
                      lineHeight: 1.4,
                      textAlign: 'left',
                    }}
                  >
                    {item.subtitle}
                  </div>

                  <div
                    className="favoritesSeller"
                    style={{
                      width: '100%',
                      marginTop: '10px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                      color: '#1B1A25',
                      fontSize: '11px',
                      fontWeight: 400,
                      lineHeight: 1.4,
                      textAlign: 'left',
                    }}
                  >
                    <BsShop size={14} />
                    <span>{item.seller}</span>
                  </div>

                  <div
                    className="favoritesFitDetails"
                    style={{
                      width: '100%',
                      marginTop: '12px',
                      minHeight: '50px',
                      backgroundColor: '#FFFFFF',
                      border: '1px solid #C8C4D9',
                      borderRadius: '4px',
                      padding: '8px',
                      boxSizing: 'border-box',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'center',
                      gap: '2px',
                    }}
                  >
                    <div
                      style={{
                        color: '#61646B',
                        fontSize: '11px',
                        fontWeight: 400,
                        lineHeight: 1.3,
                      }}
                    >
                      {item.fit1}
                    </div>
                    {item.fit2 ? (
                      <div
                        style={{
                          color: '#61646B',
                          fontSize: '11px',
                          fontWeight: 400,
                          lineHeight: 1.3,
                        }}
                      >
                        {item.fit2}
                      </div>
                    ) : null}
                  </div>

                  <div
                    className="favoritesPrice"
                    style={{
                      width: '100%',
                      marginTop: '12px',
                      color: '#1A3C6E',
                      fontSize: '16px',
                      fontWeight: 600,
                      lineHeight: 1.2,
                      textAlign: 'left',
                    }}
                  >
                    {item.price}
                  </div>

                  <Link
                    className="favoritesSellerButton"
                    href="/chat-screens"
                    style={{
                      width: '100%',
                      height: '48px',
                      marginTop: '12px',
                      borderRadius: '8px',
                      border: 'none',
                      backgroundColor: '#1A3C6E',
                      color: '#FFFFFF',
                      fontSize: '16px',
                      fontWeight: 700,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '8px',
                      cursor: 'pointer',
                      textDecoration: 'none',
                    }}
                  >
                    <MdOutlineMessage size={18} />
                    <span>Chat With Seller</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </main>

      <nav className="mobileBottomNav favoritesMobileBottomNav" aria-label="Mobile navigation">
        {[
          { label: 'Home', icon: MdHomeFilled, href: '/market-home', key: 'home' },
          { label: 'Search', icon: IoMdSearch, href: '/market-search', key: 'search' },
          { label: 'Chat', icon: MdOutlineMessage, href: '/chat-screens', key: 'chat' },
          { label: 'Order', icon: MdOutlineShoppingCart, href: '/orders', key: 'order' },
          { label: 'Profile', icon: CgProfile, href: '/profile', key: 'profile' },
        ].map(({ label, icon: Icon, href, key }) => (
          <Link
            key={label}
            href={href}
            className={`mobileBottomNavItem${key === 'profile' ? ' is-active' : ''}`}
          >
            <Icon size={16} />
            <span>{label}</span>
          </Link>
        ))}
      </nav>
    </div>
  )
}

export default Page

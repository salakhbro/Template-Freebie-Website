import React from 'react';
import '../../assets/style/Home.css';
import Hero from '../../assets/images/hero.jpg';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import Tshirt from '../../assets/images/t-shirt.png';
import Jeans from '../../assets/images/jeans.png';
import Shirt from '../../assets/images/shirt.png';
import Sleeve from '../../assets/images/sleeve.png';
import Shirt1 from '../../assets/images/shirt(1).png';
import Tshirt1 from '../../assets/images/t-shirt(1).png';
import Shorts from '../../assets/images/shorts.png';
import Jeans1 from '../../assets/images/jeans(1).png';
import Casual from '../../assets/images/casual.png';
import Formal from '../../assets/images/formal.png';
import Party from '../../assets/images/party.png';
import Gym from '../../assets/images/gym.png';
import '../../assets/style/swiper.css';

function Home() {
  const newArrivals = [
    { id: 1, title: "T-shirt with Tape Details", rating: 4.5, price: 120, oldPrice: null, discount: null, image: Tshirt },
    { id: 2, title: "Skinny Fit Jeans", rating: 3.5, price: 240, oldPrice: 260, discount: "-20%", image: Jeans },
    { id: 3, title: "Checkered Shirt", rating: 4.5, price: 180, oldPrice: null, discount: null, image: Shirt },
    { id: 4, title: "Sleeve Striped T-shirt", rating: 4.5, price: 130, oldPrice: 160, discount: "-30%", image: Sleeve },
  ];

  const topSelling = [
    { id: 1, title: "T-shirt with Tape Details", rating: 4.5, price: 212, oldPrice: 232, discount: "-20%", image: Shirt1 },
    { id: 2, title: "Skinny Fit Jeans", rating: 3.5, price: 240, oldPrice: null, image: Tshirt1 },
    { id: 3, title: "Checkered Shirt", rating: 4.5, price: 180, oldPrice: null, discount: null, image: Shorts },
    { id: 4, title: "Sleeve Striped T-shirt", rating: 4.5, price: 130, oldPrice: null, discount: null, image: Jeans1 },
  ];

  const renderStars = (rating) => {
    return [...Array(5)].map((_, i) => (
      <span key={i} style={{ color: i < Math.floor(rating) ? '#FFC633' : '#e0e0e0', fontSize: '18px' }}>
        ★
      </span>
    ));
  };

  return (
    <div className='home-jsx' style={{ color: '#000' }}>
      <section className="hero">
        <section className='matches'>
          <div className='hero-text'>
            <h2 style={{ color: '#000' }}>FIND CLOTHES <br /> THAT MATCHES <br /> YOUR STYLE</h2>
            <p style={{ color: '#000' }}>Browse through our diverse range of meticulously crafted garments, <br /> designed to bring out your individuality and cater to your sense of style.</p>
            <button className='shop-btn'>Shop Now</button>

            <section className='hero-two-text'>
              <div><h3 style={{ color: '#000' }}>200+</h3><p style={{ color: '#000' }}>International Brands</p></div>
              <div><h3 style={{ color: '#000' }}>2,000+</h3><p style={{ color: '#000' }}>High-Quality Products</p></div>
              <div><h3 style={{ color: '#000' }}>30,000+</h3><p style={{ color: '#000' }}>Happy Customers</p></div>
            </section>
          </div>
        </section>
        <div className="hero-img">
          <img src={Hero} alt="Hero" className='hero-image' />
        </div>
      </section>

      <Swiper
        slidesPerView={4}
        spaceBetween={30}
        loop={true}
        pagination={{ clickable: true }}
        navigation={true}
        modules={[Pagination, Navigation]}
        className="mySwiper"
        style={{ color: '#000' }}
      >
        {['VERSACE', 'ZARA', 'GUCCI', 'PRADA', 'CALVIN KLEIN', 'PUMA', 'ADIDAS', 'POLO'].map((brand, index) => (
          <SwiperSlide key={index} style={{ color: '#fff' }}>{brand}</SwiperSlide>
        ))}
      </Swiper>

      <h1 style={{ textAlign: 'center', color: '#000', marginTop: "100px", fontSize: '40px', fontWeight: '800' }}>NEW ARRIVALS</h1>

      <div className="product-grid" style={{ display: 'flex', justifyContent: 'center', gap: '20px', flexWrap: 'wrap', padding: '40px 0' }}>
        {newArrivals.map((product) => (
          <div key={product.id} className="product-card" style={{ width: '280px' }}>
            <div className="image-wrapper" style={{ backgroundColor: '#F0EEED', borderRadius: '20px', position: 'relative', height: '300px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <img src={product.image} alt={product.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              {product.discount && (
                <div className="badge" style={{ position: 'absolute', top: '10px', right: '10px', background: '#FF3333', color: 'white', padding: '5px 12px', borderRadius: '20px', fontSize: '12px' }}>
                  {product.discount}
                </div>
              )}
            </div>
            <div className="product-info" style={{ padding: '15px 0' }}>
              <h3 style={{ fontSize: '18px', fontWeight: 'bold', color: '#000' }}>{product.title}</h3>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', margin: '10px 0' }}>
                <div className="stars">{renderStars(product.rating)}</div>
                <span style={{ color: '#000' }}>{product.rating}/5</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span style={{ fontSize: '20px', fontWeight: 'bold', color: '#000' }}>${product.price}</span>
                {product.oldPrice && <span style={{ textDecoration: 'line-through', color: 'gray' }}>${product.oldPrice}</span>}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '50px' }}>
        <button className="view-all-btn" style={{ color: '#000' }}>View All</button>
      </div>

      <h1 style={{ textAlign: 'center', color: '#000', fontSize: '40px', fontWeight: '800' }}>TOP SELLING</h1>
      <div className="product-grid" style={{ display: 'flex', justifyContent: 'center', gap: '20px', flexWrap: 'wrap', padding: '40px 0' }}>
        {topSelling.map((product) => (
          <div key={product.id} className="product-card" style={{ width: '280px' }}>
            <div className="image-wrapper" style={{ backgroundColor: '#F0EEED', borderRadius: '20px', height: '300px', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <img src={product.image} alt={product.title} style={{ width: '100%', height: '100%', objectFit: 'contain', padding: '10px' }} />
            </div>
            <div className="product-info" style={{ padding: '15px 0' }}>
              <h3 style={{ fontSize: '18px', fontWeight: 'bold', color: '#000' }}>{product.title}</h3>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
                <div className="stars">{renderStars(product.rating)}</div>
                <span style={{ color: '#000' }}>{product.rating}/5</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span style={{ fontSize: '24px', fontWeight: 'bold', color: '#000' }}>${product.price}</span>
                {product.oldPrice && <span style={{ textDecoration: 'line-through', color: '#999' }}>${product.oldPrice}</span>}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '50px' }}>
        <button className="view-all-btn" style={{ color: '#000' }}>View All</button>
      </div>

      <section className="style-section">
        <h2 className="style-title" style={{ color: '#000' }}>BROWSE BY DRESS STYLE</h2>
        <div className="style-grid">
          <div className="style-card card-small">
            <h3 className="card-label" style={{ color: '#000' }}>Casual</h3>
            <img src={Casual} alt="Casual" />
          </div>
          <div className="style-card card-larges">
            <h3 className="card-label" style={{ color: '#000' }}>Formal</h3>
            <img src={Formal} alt="Formal" />
          </div>
          <div className="style-card card-large">
            <h3 className="card-label" style={{ color: '#000' }}>Party</h3>
            <img src={Party} alt="Party" />
          </div>
          <div className="style-card card-small">
            <h3 className="card-label" style={{ color: '#000' }}>Gym</h3>
            <img src={Gym} alt="Gym" />
          </div>
        </div>
      </section>

      <section className="customer-section">
        <div className="header-container">
          <h2 className="title" style={{ color: '#000' }}>OUR HAPPY CUSTOMERS</h2>
          <div className="nav-buttons">
            <button className="nav-btn" style={{ color: "#000" }}>←</button>
            <button className="nav-btn" style={{ color: "#000" }}>→</button>
          </div>
        </div>

        <div className="cards-wrapper">
          {[
            { name: "Sarah M.", text: "I'm blown away by the quality and style of the clothes I received from Shop.co. From casual wear to elegant dresses, every piece I've bought has exceeded my expectations." },
            { name: "Alex K.", text: "Finding clothes that align with my personal style used to be a challenge until I discovered Shop.co. The range of options they offer is truly remarkable, catering to a variety of tastes and occasions." },
            { name: "James L.", text: "As someone who's always on the lookout for unique fashion pieces, I'm thrilled to have stumbled upon Shop.co. The selection of clothes is not only diverse but also on-point with the latest trends." }
          ].map((user, idx) => (
            <div key={idx} className="testimonial-card">
              <div className="stars">★★★★★</div>
              <div className="user-info">
                <span className="user-name" style={{ color: '#000' }}>{user.name}</span>
                <span className="verify-icon">✓</span>
              </div>
              <p className="review-text" style={{ color: '#000' }}>"{user.text}"</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Home;
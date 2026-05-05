import React, { useState } from 'react';
import '../../assets/style/Category.css';
import { MdKeyboardArrowRight } from "react-icons/md";
import { FaStar, FaStarHalfAlt } from "react-icons/fa";
import Tshirt from '../../assets/images/t-shirt(2).png'
import PoloTshirt from '../../assets/images/polo-t-shirt.png'
import BlackTshirt from '../../assets/images/black-t-shirt.png'
import Shirt from '../../assets/images/shirt.png'
import ShirtsT from '../../assets/images/t-shirt(1).png'
import Shirt1 from '../../assets/images/shirt(1).png'
import Sleeve from '../../assets/images/sleeve.png'
import Shorts from '../../assets/images/shorts.png'
import Fit from '../../assets/images/fit.png'
import { LuSlidersVertical } from "react-icons/lu";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

function Category() {

  const perpage = 9

  const products = [
    { id: 1, name: "Gradient Graphic T-shirt", price: 145, oldPrice: null, rating: 3.5, img: Tshirt },
    { id: 2, name: "Polo with Tipping Details", price: 180, oldPrice: null, rating: 4.5, img: PoloTshirt },
    { id: 3, name: "Black Striped T-shirt", price: 120, oldPrice: 160, rating: 5.0, img: BlackTshirt },
    { id: 4, name: "Skinny Fit Jeans", price: 240, oldPrice: 260, rating: 3.5, img: Fit },
    { id: 5, name: "Checkered Shirt", price: 180, oldPrice: null, rating: 4.5, img: Shirt },
    { id: 6, name: "Sleeve Striped T-shirt", price: 130, oldPrice: 160, rating: 4.5, img: Sleeve },
    { id: 7, name: "Vertical Striped Shirt", price: 212, oldPrice: 232, rating: 5.0, img: Shirt1 },
    { id: 8, name: "Courage Graphic T-shirt", price: 145, oldPrice: null, rating: 4.0, img: ShirtsT },
    { id: 9, name: "Loose Fit Bermuda Shorts", price: 80, oldPrice: null, rating: 3.0, img: Shorts },
    { id: 10, name: "Gradient Graphic T-shirt", price: 145, oldPrice: null, rating: 3.5, img: Tshirt },
    { id: 11, name: "Polo with Tipping Details", price: 180, oldPrice: null, rating: 4.5, img: PoloTshirt },
    { id: 12, name: "Black Striped T-shirt", price: 120, oldPrice: 160, rating: 5.0, img: BlackTshirt },
    { id: 13, name: "Skinny Fit Jeans", price: 240, oldPrice: 260, rating: 3.5, img: Fit },
    { id: 14, name: "Checkered Shirt", price: 180, oldPrice: null, rating: 4.5, img: Shirt },
    { id: 15, name: "Sleeve Striped T-shirt", price: 130, oldPrice: 160, rating: 4.5, img: Sleeve },
    { id: 16, name: "Vertical Striped Shirt", price: 212, oldPrice: 232, rating: 5.0, img: Shirt1 },
    { id: 17, name: "Courage Graphic T-shirt", price: 145, oldPrice: null, rating: 4.0, img: ShirtsT },
    { id: 18, name: "Loose Fit Bermuda Shorts", price: 80, oldPrice: null, rating: 3.0, img: Shorts },
    { id: 19, name: "Gradient Graphic T-shirt", price: 145, oldPrice: null, rating: 3.5, img: Tshirt },
    { id: 20, name: "Polo with Tipping Details", price: 180, oldPrice: null, rating: 4.5, img: PoloTshirt },
    { id: 21, name: "Black Striped T-shirt", price: 120, oldPrice: 160, rating: 5.0, img: BlackTshirt },
    { id: 22, name: "Skinny Fit Jeans", price: 240, oldPrice: 260, rating: 3.5, img: Fit },
    { id: 23, name: "Checkered Shirt", price: 180, oldPrice: null, rating: 4.5, img: Shirt },
    { id: 24, name: "Sleeve Striped T-shirt", price: 130, oldPrice: 160, rating: 4.5, img: Sleeve },
    { id: 25, name: "Vertical Striped Shirt", price: 212, oldPrice: 232, rating: 5.0, img: Shirt1 },
    { id: 26, name: "Courage Graphic T-shirt", price: 145, oldPrice: null, rating: 4.0, img: ShirtsT },
    { id: 27, name: "Loose Fit Bermuda Shorts", price: 80, oldPrice: null, rating: 3.0, img: Shorts },
  ];

  const colors = [
    { id: 1, name: 'green', hex: '#00C12B' },
    { id: 2, name: 'red', hex: '#F50606' },
    { id: 3, name: 'yellow', hex: '#F5DD06' },
    { id: 4, name: 'orange', hex: '#F57906' },
    { id: 5, name: 'aqua', hex: '#06CAF5' },
    { id: 6, name: 'blue', hex: '#063AF5' },
    { id: 7, name: 'purple', hex: '#7D06F5' },
    { id: 8, name: 'pink', hex: '#F506A4' },
    { id: 9, name: 'white', hex: '#FFFFFF' },
    { id: 10, name: 'black', hex: '#000000' },
  ];
  
  const [currentPage, setCurrentPage] = useState("")
  const [totalPages] = useState("")
  const [selectedColor, setSelectedColor] = useState(colors[5].hex);
  const [minPrice, setMinPrice] = useState(50);
  const [maxPrice, setMaxPrice] = useState(200);
  const maxLimit = 500;

  const minPercent = (minPrice / maxLimit) * 100;
  const maxPercent = (maxPrice / maxLimit) * 100;

  return (
    <div className='category-jsx'>
      <div className='homes'>Home <span>Casual</span></div>

      <div className="category-main-content">
        <section className='category-sidebar'>
          <div className='sidebar'>
            <h3>Filters</h3>
            <LuSlidersVertical className='sidebar-icon' />
          </div>
          <hr />
          <div className="clothes">
            {['T-shirt', 'Shorts', 'Shirts', 'Hoodie', 'Jeans'].map(item => (
              <div key={item} className="t-shirt">
                <h4>{item}</h4>
                <MdKeyboardArrowRight className='arrow-right' />
              </div>
            ))}
          </div>
          <hr className='h-r' />
          <div className="price-range-container">
            <div className="price-header"><h3>Price</h3><h1 className="chevron">^</h1></div>
            <div className="price-track-wrapper">
              <div className="price-track-base" />
              <div className="price-track-fill" style={{ left: `${minPercent}%`, right: `${100 - maxPercent}%` }} />
              <input type="range" min="0" max={maxLimit} value={minPrice} onChange={(e) => setMinPrice(Math.min(Number(e.target.value), maxPrice - 10))} className="price-slider" />
              <input type="range" min="0" max={maxLimit} value={maxPrice} onChange={(e) => setMaxPrice(Math.max(Number(e.target.value), minPrice + 10))} className="price-slider" />
            </div>
            <div className="price-labels">
              <span style={{ left: `${minPercent}%` }}>${minPrice}</span>
              <span style={{ left: `${maxPercent}%` }}>${maxPrice}</span>
            </div>
          </div>
          <hr />
          <div className="color-header">
            <div className='color-text'><h3 style={{ color: "#000" }}>Colors</h3><h1 className="chevrons">^</h1></div>
            <div className="colors">
              {colors.map((color) => (
                <div key={color.id} className="color-circle" style={{ backgroundColor: color.hex, outline: "none" }} onClick={() => setSelectedColor(color.hex)}>
                  {selectedColor === color.hex && <span className="checkmark">✓</span>}
                </div>
              ))}
            </div>
          </div>
          <hr />
          <div className="size-header">
            <div className='size-text'><h3>Size</h3><h1 className="chevrons">^</h1></div>
            <div className="size">
              <div className='size-xx-small'>XX-Small</div>
              <div className='size-x-small'>X-Small</div>
              <div className='small'>Small</div>
              <div className='medium'>Medium</div>
              <div className='large'>Large</div>
              <div className='x-large'>X-large</div>
              <div className='x-x-large'>XX-Large</div>
              <div className='three-x-large'>3X-Large</div>
              <div className='four-x-large'>4X-Large</div>
            </div>
          </div>
          <hr />

          <div className='drees-style'>
            <div className='drees-text'><h3 className='drees'>Dress Style</h3><h1 className="chevrons">^</h1></div>
            {['Casual', 'Formal', 'Party', 'Gym'].map(st => (
              <div key={st} className="t-shirt"><h4>{st}</h4><MdKeyboardArrowRight className='arrow-right' /></div>
            ))}
            <button className='apply-btn'>Apply Filter</button>
          </div>
        </section>
            <section className="product-grid-section" style={{ color: "#000" }}>
            <div className="grid-header">
              <h2 style={{ color: "#000" }}>Casual</h2>
              <p>Showing 1-10 of 100 Products Sort by: <b>Most Popular ^</b></p>
            </div>
            <div className="products-container">
              {products.map(product => (
                <div key={product.id} className="product-item">
                  <div className="product-img-box"><img src={product.img} alt={product.name} /></div>
                  <h3>{product.name}</h3>
                  <div className="product-rating">
                    <FaStar /><FaStar /><FaStar /><FaStarHalfAlt /> <span>{product.rating}/5</span>
                  </div>
                  <div className="product-price">
                    <span className="p-current" style={{ color: "#000" }}>${product.price}</span>
                    {product.oldPrice && <span className="p-old" style={{ color: "#000" }}>${product.oldPrice}</span>}
                    {product.oldPrice && <span className="p-discount" style={{ color: "#000" }}>-{Math.round((1 - product.price / product.oldPrice) * 100)}%</span>}
                  </div>
                </div>
              ))}
            </div>
          </section>
      </div>

      <section>
        <div className='btn-json'>
          <button className="next"
            disabled={currentPage === totalPages} onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}>
            Previous
          </button>
          <button className="previous" disabled={currentPage === 1} onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}>
            Next →
          </button>

          <span>{currentPage} / {totalPages}</span>

        </div>
      </section>
    </div>
  );
}

export default Category;
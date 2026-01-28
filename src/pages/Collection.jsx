import React, { useContext, useEffect, useState } from "react";
import { assets } from "../assets/assets";
import Title from "../component/Title";
import { ShopContext } from "../context/ShopContext";
import ProductItem from "../component/ProductItem";


const Collection = () => {
  const [showFilter, setShowFilter] = useState(false);
  const {products} = useContext(ShopContext);
  const [filterProduct,setFilterProduct] = useState([]);
  const [cate,setCate] = useState([]);
  const [subCate,setSubCate] = useState([]);
  const [sort,setSort] = useState('relavent')
  const {search,showSearch} = useContext(ShopContext);
  

  // filter category wise show cate and subcate
  const toggleCate = (e) => {
    if (cate.includes(e.target.value)) {
      setCate(prev => prev.filter(item => item !== e.target.value))
    }else{
      setCate(prev => [...prev,e.target.value])
    }
  }

  const toggleSubCate = (e) => {
    if (subCate.includes(e.target.value)) {
      setSubCate(prev => prev.filter(item => item !== e.target.value))
    }else{
      setSubCate(prev => [...prev,e.target.value])
    }
  }

  const applyFilter = () => {
    let productCopy = products.slice();

    if (showSearch && search) {
      productCopy = productCopy.filter(item => item.name.toLowerCase().includes(search.toLowerCase()) || item.category.toLowerCase().includes(search.toLowerCase()))
    }

    if (cate.length > 0) {
      productCopy = productCopy.filter(item => cate.includes(item.category));
    }
    if (subCate.length > 0) {
      productCopy = productCopy.filter(item => subCate.includes(item.subCategory));
    }
    setFilterProduct(productCopy)
  }

  // high and low product show
  const sortProduct = () => {
    let fpCopy = filterProduct.slice();
    switch(sort){
      case 'low-high':
        setFilterProduct(fpCopy.sort((a,b) => (a.price - b.price)));
        break;
      case 'high-low':
        setFilterProduct(fpCopy.sort((a,b) => (b.price - a.price)));
        break;
      default:
        applyFilter();
        break;
    }
  }

  useEffect(() => {
    applyFilter()
  // eslint-disable-next-line react-hooks/exhaustive-deps
  },[cate, subCate,search,showSearch])

  useEffect(() => {
    sortProduct()
  // eslint-disable-next-line react-hooks/exhaustive-deps
  },[sort])

  return (
    <div className="flex flex-col sm:flex-row gap-1 sm:gap-10 pt-10 border-t border-gray-200">
      {/* filter option */}
      <div className="min-w-60">
        <p onClick={() => setShowFilter(!showFilter)} className="my-2 text-xl flex- items-center cursor-pointer gap-2">
          FILTERS
          <img className={`h-3 sm:hidden ${showFilter ? 'rotate-90' : ''}`} src={assets.dropdown_icon} alt="" />
        </p>
        {/* Category Filter */}
        <div className={`border border-gray-300 pl-5 py-3 mt-6 ${showFilter ? 'block' : 'hidden'} sm:block`}>
          <p className="mb-3 text-sm font-medium">CATEGORIES</p>
          <div className="flex flex-col gap-2 text-sm font-light text-gray-700">
            <p className="flex gap-2">
              <input
                className="w-3"
                type="checkbox"
                value={"Men"}
                onChange={toggleCate}
              />
              Men
            </p>
            <p className="flex gap-2">
              <input
                className="w-3"
                type="checkbox"
                value={"Women"}
                onChange={toggleCate}
              />
              Women
            </p>
            <p className="flex gap-2">
              <input
                className="w-3"
                type="checkbox"
                value={"Kids"}
                onChange={toggleCate}
              />
              Kids
            </p>
          </div>
        </div>
        {/* SubCategory Filter */}
        <div className={`border border-gray-300 pl-5 py-3 mt-4 ${showFilter ? 'block' : 'hidden'} sm:block`}>
          <p className="mb-3 text-sm font-medium">TYPE</p>
          <div className="flex flex-col gap-2 text-sm font-light text-gray-700">
            <p className="flex gap-2">
              <input
                className="w-3"
                type="checkbox"
                value={"Topwear"}
                onChange={toggleSubCate}
              />
              Topwear
            </p>
            <p className="flex gap-2">
              <input
                className="w-3"
                type="checkbox"
                value={"Bottomwear"}
                onChange={toggleSubCate}
              />
              Bottomwear
            </p>
            <p className="flex gap-2">
              <input
                className="w-3"
                type="checkbox"
                value={"Winterwear"}
                onChange={toggleSubCate}
              />
              Winterwear
            </p>
          </div>
        </div>
      </div>
      {/* Right Side */}
      <div className="flex-1">
          <div className="flex justify-between text-base sm:text-2xl mb-4">
            <Title text1={'ALL'} text2={'COLLECTION'} />
            {/* Product Sort */}
            <select onChange={(e) => setSort(e.target.value)} className="border-2 border-gray-300 text-sm px-2">
              <option value="relavent">Sort by: Relavent</option>
              <option value="low-high">Sort by: Low to High</option>
              <option value="high-low">Sort by: High to Low</option>
            </select>
          </div>
          {/* Map Product */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 gap-y-6">
              {
                filterProduct.map((item,index) => (
                  <ProductItem key={index} name={item.name} image={item.image} price={item.price} id={item._id} />
                ))
              }
          </div>
      </div>
    </div>
  );
};

export default Collection;

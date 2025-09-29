import { useState } from 'react'
import './card.css'

function Card( {imgSrc, productName, price}) {
    const [isLike, setIsLike] = useState(false)
    
    return (
        <div className="card">
            <div className="thumbnail-wrap">
                <img src={imgSrc} alt="이미지" className="thumbnail" />
            </div>

            <div className="product-name">{productName}</div>

            <div className='price-wrap'>
                <div className="price">{price.toLocaleString()}</div>
                <span
                    className='like-ikon'
                    onClick={() => setIsLike(!isLike)}
                >{isLike ? "❤️" : "🤍"}</span>
            </div>
             
        </div>
    )
}

export default Card
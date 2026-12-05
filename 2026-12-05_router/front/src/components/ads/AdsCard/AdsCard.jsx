function AdsCard({ ad }) {
  return (
    <>
      <h2 className="ad__title">{ad.title}</h2>
      <p className="ad__description">Описание: {ad.description}</p>
      <div className="ad__price">Цена: {ad.price}</div>
      <div className="ad_city">Город: {ad.city}</div>
      <img className="ad_img" src={ad.imageUrl} alt={ad.title} />
      <div className="ad_status"> Статус: {ad.status} </div>
      <div className="ad_category"> Категория {ad.categoryId} </div>
    </>
  );
}

export default AdsCard;

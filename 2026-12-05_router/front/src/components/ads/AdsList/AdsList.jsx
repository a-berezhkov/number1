import { useEffect, useState } from "react";
import AdsAPI from "../AdsAPI";
import AdsCard from "../AdsCard/AdsCard";

function AdsList() {
  const [ads, setAds] = useState([]);

  useEffect(() => {
    AdsAPI.getAds().then((data) => setAds(data));
  }, []);

  return (
    <div className="ads">
      {ads.map((ad) => (
        <div className="ad" key={ad.id}>
          <AdsCard ad={ad} />
        </div>
      ))}
    </div>
  );
}

export default AdsList;

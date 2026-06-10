import { useState, useEffect } from 'react';

function StreetViewMap() {
    const [coords, setCoords] = useState(null);

    useEffect(() => {
        fetch('http://localhost:8080/getCoordinates')
            .then(res => res.json())
            .then(data =>{
                setCoords(data)
                console.log(data)
            });
    }, []);

    // Minimal fix: wait until coordinates are loaded before rendering
    if (!coords) return <div>Loading...</div>;

    const baseUrl = "https://www.google.com/maps/embed?pb=!4v1740000000000!6m8!1m7!1sAF1QipP9R7x8yQ_8x8yQ_8x8yQ_8x8yQ!2m2!1dLAT!2dLNG!3f75!4f4.92!5f0.7820865974627469";
    const finalUrl = baseUrl.replace("LAT", coords[0]).replace("LNG", coords[1]);
    console.log(finalUrl);
    return (
        <div className="streetview-fullscreen">
            <iframe
                title="Street View"
                width="1000"
                height="550"
                style={{ border: 0, position: 'absolute', top: '-70px', left: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src={finalUrl}
                allowFullScreen
            />
        </div>
    );
}

export default StreetViewMap;
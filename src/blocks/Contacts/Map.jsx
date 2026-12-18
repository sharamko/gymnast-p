'use client';
import {
  GoogleMap,
  LoadScriptNext,
  Marker,
  InfoWindow,
} from '@react-google-maps/api';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';

const containerStyle = {
  width: '100%',
  height: '100%',
  minHeight: '600px',
};

const center = { lat: 32.913353, lng: -117.164003 };

export default function MapWithInfoWindows({ data }) {
  const [selectedLocation, setSelectedLocation] = useState(null);

  return (
    <div className="map">
      <LoadScriptNext
        googleMapsApiKey={process.env.NEXT_PUBLIC_MAP_API}
        language="en"
      >
        <GoogleMap mapContainerStyle={containerStyle} center={center} zoom={12}>
          {data?.cards?.map((location) => (
            <Marker
              key={location.id}
              position={{ lat: +location?.lat, lng: +location?.lng }}
              onClick={() => setSelectedLocation(location)}
            />
          ))}

          {selectedLocation && (
            <InfoWindow
              position={{
                lat: +selectedLocation?.lat,
                lng: +selectedLocation?.lng,
              }}
              onCloseClick={() => setSelectedLocation(null)}
              className="position"
            >
              <div>
                <div className="position-inside">
                  <h2 className="position-title">{selectedLocation.title}</h2>
                  <p className="position-text">{selectedLocation.address}</p>
                  <a
                    href={`https://www.google.com/maps/dir/?api=1&destination=${+selectedLocation?.lat},${+selectedLocation?.lng}`}
                    target="_blank"
                    rel="nofollow"
                    className="position-button"
                  >
                    {selectedLocation.directions}
                  </a>
                </div>
                <Link
                  href={`tel:${selectedLocation.phone}`}
                  className="position-link"
                >
                  <Image
                    src={'/icon-tel.svg'}
                    alt={'phone'}
                    width={32}
                    height={32}
                  />
                  {selectedLocation.phone}
                </Link>
                <Link
                  href={`mailto:${selectedLocation.email}`}
                  className="position-link"
                >
                  <Image
                    src={'/mail.svg'}
                    alt={'email'}
                    width={32}
                    height={32}
                  />
                  {selectedLocation.email}
                </Link>
              </div>
            </InfoWindow>
          )}
        </GoogleMap>
      </LoadScriptNext>
    </div>
  );
}

import React from 'react';

const Section2 = () => {
  const movies = [
    {
      BgImage: 'https://i.pinimg.com/736x/f1/a5/64/f1a5640fe39cb3e00ec09929ad9a8ac5.jpg',
      title: 'Echoes of Vengeance',
      starRating: 4.6,
    },
    {
      BgImage: 'https://i.pinimg.com/736x/78/4c/30/784c308a33e06bcc185338b50c6b47e3.jpg',
      title: 'Black Signal',
      starRating: 3.9,
    },
    {
      BgImage: 'https://i.pinimg.com/736x/65/48/d6/6548d69c619e736c05cb97704017dad5.jpg',
      title: 'After Dark City',
      starRating: 4.2,
    },
    {
      BgImage: 'https://i.pinimg.com/736x/21/ce/52/21ce5263171481886a153ad6ab9d9c92.jpg',
      title: 'Last Transmission',
      starRating: 4.8,
    },
    {
      BgImage: 'https://i.pinimg.com/1200x/ff/92/35/ff9235cd827885e439aef1bb9e153754.jpg',
      title: 'Cold Horizon',
      starRating: 3.6,
    },
    {
      BgImage: 'https://i.pinimg.com/1200x/f4/e7/1f/f4e71f9372df87e15f0eadcbe7170d70.jpg',
      title: 'Nocturne Protocol',
      starRating: 4.4,
    },
    {
      BgImage: 'https://i.pinimg.com/1200x/65/a2/3b/65a23bd9fb01161c9417960efa315172.jpg',
      title: 'Crimson Aftermath',
      starRating: 3.8,
    },
    {
      BgImage: 'https://i.pinimg.com/1200x/d6/e0/29/d6e0295b8c561539317b80ece9f641dc.jpg',
      title: 'Neon Divide',
      starRating: 4.1,
    },
    {
      BgImage: 'https://i.pinimg.com/736x/ae/d3/cf/aed3cf1596fc11521fb0fd03df3b1d65.jpg',
      title: 'Shadow Protocol',
      starRating: 4.9,
    },
    {
      BgImage: 'https://i.pinimg.com/736x/86/85/27/868527ec99e011a75554480f73094022.jpg',
      title: 'Midnight Runway',
      starRating: 3.4,
    },
    {
      BgImage: 'https://i.pinimg.com/1200x/de/0e/38/de0e388b86c8958bd224f8adee9ccfdc.jpg',
      title: 'Iron Skies',
      starRating: 4.7,
    },
    {
      BgImage: 'https://i.pinimg.com/736x/35/7c/45/357c453697e88ca96a0f29c165dc8496.jpg',
      title: 'Silent District',
      starRating: 3.7,
    },
    {
      BgImage: 'https://i.pinimg.com/1200x/bd/fc/8d/bdfc8de1deae7f00f8a3924e1999d054.jpg',
      title: 'Rogue Frequency',
      starRating: 4.3,
    },
    {
      BgImage: 'https://sm.ign.com/ign_in/screenshot/default/shin-chan_ths7.jpg',
      title: 'Crayon Shin-chan (Movie/Series)',
      starRating: 4.3,
    },
    {
      BgImage: 'https://variety.com/wp-content/uploads/2014/11/stand-by-me-doraemon.jpg',
      title: 'Stand By Me Doraemon',
      starRating: 4.6,
    },
    {
      BgImage:
        'https://m.media-amazon.com/images/M/MV5BMzc1YjI4YTQtZTNlYi00OTM3LWI0NmEtODlmYmFjMTcwNjM2XkEyXkFqcGc@._V1_.jpg',
      title: 'Tom & Jerry (2021)',
      starRating: 4.1,
    },
    {
      BgImage: 'https://www.acmodasi.in/amdb/images/movie/i/6/oggy-and-the-cockroaches-the-movie-2013-y4VaBc.jpg',
      title: 'Oggy and the Cockroaches',
      starRating: 3.9,
    },
    {
      BgImage: 'https://i.etsystatic.com/19463182/r/il/aa6bec/5634913230/il_fullxfull.5634913230_mwog.jpg',
      title: 'Pokémon: The Movie',
      starRating: 4.5,
    },
    {
      BgImage: 'https://mcswebsites.blob.core.windows.net/1013/Event_9483//DBZ-BoG_Banner-1x1-EN_1&2MAR-EXT-hd.jpg',
      title: 'Dragon Ball Z: Battle of Gods',
      starRating: 4.7,
    },
    {
      BgImage: 'https://images.jdmagicbox.com/comp/jd_social/news/2018jul17/image-78730-kagp79jvcq.jpg',
      title: 'Ben 10: Secret of the Omnitrix',
      starRating: 4.0,
    },
    {
      BgImage:
        'https://rukminim2.flixcart.com/image/480/480/l44hyfk0/poster/p/j/c/large-ninja-hattori-big-size-flex-poster-for-room-md-4293-24x36-original-imagf3j5pyephydr.jpeg?q=90',
      title: 'Ninja Hattori',
      starRating: 4.4,
    },
    {
      BgImage: 'https://www.animenewsnetwork.com/images/encyc/A11716-646689703.1511463126.jpg',
      title: 'Doraemon: Nobita and the New Steel Troops — Winged Angels',
      starRating: 4.2,
    },
    {
      BgImage: 'https://i.ytimg.com/vi/G6h5DoFhL9M/maxresdefault.jpg',
      title: 'Perman',
      starRating: 3.8,
    },
    {
      BgImage: 'https://i.ytimg.com/vi/E9f9BRlaQeg/maxresdefault.jpg',
      title: 'Crayon Shin-chan: Crash! Graffiti Kingdom and Almost Four Heroes',
      starRating: 4.6,
    },
    {
      BgImage: 'https://i.pinimg.com/736x/19/4e/25/194e2595f60180165885277907a94c60.jpg',
      title: "Doraemon: Nobita's Birth of Japan 2016",
      starRating: 4.3,
    },
    {
      BgImage:
        'https://m.media-amazon.com/images/S/pv-target-images/8efcdd638a39be25aa728a1431504e846fae685203e6ec5cc183df52e369009e.png',
      title: 'Pokémon the Movie: I Choose You!',
      starRating: 4.5,
    },
  ];

  return (
    <section className="w-full rounded-xl flex flex-col gap-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl lg:text-3xl text-white font-bold">You Might Like</h2>
        <div className="px-2 py-1 bg-gray-500 rounded-lg text-white lg:text-2xl">See All</div>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 auto-rows-auto gap-4">
        {movies.map((movie, index) => {
          return (
            <div
              key={index}
              style={{
                backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0), rgba(0,0,0,0), rgba(0,0,0,0.4) 100%),url(${movie.BgImage})`,
              }}
              className="min-h-80 rounded-xl bg-cover bg-center relative p-2 cursor-pointer hover:ring-1 ring-white transition-all duration-300 hover:scale-102 hover:shadow-lg shadow-white/10"
            >
              {/* blur */}
              <div
                className="absolute inset-0 backdrop-blur-md rounded-xl"
                style={{
                  maskImage: 'linear-gradient(to top, black 0%, black 10%, transparent 40%)',
                  WebkitMaskImage: 'linear-gradient(to top, black 0%, black 10%, transparent 25%)',
                }}
              />
              {/* content */}
              <div className="absolute right-2 rounded-lg bg-[#00000092] w-fit text-sm px-2 py-1 flex gap-1 items-center">
                <i className="ri-star-fill text-yellow-400 leading-0"></i>
                <span className="text-white">{movie.starRating}</span>
              </div>
              <div className="absolute bottom-2 left-4 right-4 text-white">
                <h2 className="text-md font-semibold text-shadow-xs text-shadow-black mb-2">{movie.title}</h2>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Section2;

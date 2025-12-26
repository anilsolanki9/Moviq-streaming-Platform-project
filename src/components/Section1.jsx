import React from 'react';

const Section1 = () => {
  // const shows = [
  //   {
  //     BgImage: 'https://i.pinimg.com/1200x/65/a2/3b/65a23bd9fb01161c9417960efa315172.jpg',
  //     title: 'Crimson Aftermath',
  //     seasonNumber: 3,
  //     episodeNumber: 7,
  //     videoLength: '42min 18sec',
  //     watchPercentage: 12,
  //   },
  //   {
  //     BgImage: 'https://i.pinimg.com/1200x/d6/e0/29/d6e0295b8c561539317b80ece9f641dc.jpg',
  //     title: 'Neon Divide',
  //     seasonNumber: 2,
  //     episodeNumber: 4,
  //     videoLength: '38min 52sec',
  //     watchPercentage: 61,
  //   },
  //   {
  //     BgImage: 'https://i.pinimg.com/736x/ae/d3/cf/aed3cf1596fc11521fb0fd03df3b1d65.jpg',
  //     title: 'Shadow Protocol',
  //     seasonNumber: 5,
  //     episodeNumber: 9,
  //     videoLength: '47min 06sec',
  //     watchPercentage: 88,
  //   },
  //   {
  //     BgImage: 'https://i.pinimg.com/736x/86/85/27/868527ec99e011a75554480f73094022.jpg',
  //     title: 'Midnight Runway',
  //     seasonNumber: 1,
  //     episodeNumber: 2,
  //     videoLength: '34min 40sec',
  //     watchPercentage: 44,
  //   },
  //   {
  //     BgImage: 'https://i.pinimg.com/1200x/de/0e/38/de0e388b86c8958bd224f8adee9ccfdc.jpg',
  //     title: 'Iron Skies',
  //     seasonNumber: 4,
  //     episodeNumber: 6,
  //     videoLength: '49min 11sec',
  //     watchPercentage: 83,
  //   },
  //   {
  //     BgImage: 'https://i.pinimg.com/736x/35/7c/45/357c453697e88ca96a0f29c165dc8496.jpg',
  //     title: 'Silent District',
  //     seasonNumber: 2,
  //     episodeNumber: 8,
  //     videoLength: '41min 09sec',
  //     watchPercentage: 69,
  //   },
  //   {
  //     BgImage: 'https://i.pinimg.com/1200x/bd/fc/8d/bdfc8de1deae7f00f8a3924e1999d054.jpg',
  //     title: 'Rogue Frequency',
  //     seasonNumber: 5,
  //     episodeNumber: 1,
  //     videoLength: '36min 55sec',
  //     watchPercentage: 58,
  //   },
  //   {
  //     BgImage: 'https://i.pinimg.com/736x/f1/a5/64/f1a5640fe39cb3e00ec09929ad9a8ac5.jpg',
  //     title: 'Echoes of Vengeance',
  //     seasonNumber: 3,
  //     episodeNumber: 10,
  //     videoLength: '52min 02sec',
  //     watchPercentage: 91,
  //   },
  //   {
  //     BgImage: 'https://i.pinimg.com/736x/78/4c/30/784c308a33e06bcc185338b50c6b47e3.jpg',
  //     title: 'Black Signal',
  //     seasonNumber: 1,
  //     episodeNumber: 5,
  //     videoLength: '39min 27sec',
  //     watchPercentage: 47,
  //   },
  //   {
  //     BgImage: 'https://i.pinimg.com/736x/65/48/d6/6548d69c619e736c05cb97704017dad5.jpg',
  //     title: 'After Dark City',
  //     seasonNumber: 4,
  //     episodeNumber: 3,
  //     videoLength: '44min 33sec',
  //     watchPercentage: 72,
  //   },
  //   {
  //     BgImage: 'https://i.pinimg.com/736x/21/ce/52/21ce5263171481886a153ad6ab9d9c92.jpg',
  //     title: 'Last Transmission',
  //     seasonNumber: 2,
  //     episodeNumber: 9,
  //     videoLength: '48min 14sec',
  //     watchPercentage: 85,
  //   },
  //   {
  //     BgImage: 'https://i.pinimg.com/1200x/ff/92/35/ff9235cd827885e439aef1bb9e153754.jpg',
  //     title: 'Cold Horizon',
  //     seasonNumber: 5,
  //     episodeNumber: 4,
  //     videoLength: '37min 49sec',
  //     watchPercentage: 63,
  //   },
  //   {
  //     BgImage: 'https://i.pinimg.com/1200x/f4/e7/1f/f4e71f9372df87e15f0eadcbe7170d70.jpg',
  //     title: 'Nocturne Protocol',
  //     seasonNumber: 3,
  //     episodeNumber: 6,
  //     videoLength: '45min 21sec',
  //     watchPercentage: 79,
  //   },
  // ];

  const shows = [
    {
      BgImage: 'https://sm.ign.com/ign_in/screenshot/default/shin-chan_ths7.jpg',
      title: 'Crayon Shin-chan (Movie/Series)',
      seasonNumber: 3,
      episodeNumber: 7,
      videoLength: '42min 18sec',
      watchPercentage: 12,
    },
    {
      BgImage: 'https://variety.com/wp-content/uploads/2014/11/stand-by-me-doraemon.jpg',
      title: 'Stand By Me Doraemon',
      seasonNumber: 2,
      episodeNumber: 4,
      videoLength: '38min 52sec',
      watchPercentage: 61,
    },
    {
      BgImage:
        'https://m.media-amazon.com/images/M/MV5BMzc1YjI4YTQtZTNlYi00OTM3LWI0NmEtODlmYmFjMTcwNjM2XkEyXkFqcGc@._V1_.jpg',
      title: 'Tom & Jerry (2021)',
      seasonNumber: 5,
      episodeNumber: 9,
      videoLength: '47min 06sec',
      watchPercentage: 88,
    },
    {
      BgImage: 'https://www.acmodasi.in/amdb/images/movie/i/6/oggy-and-the-cockroaches-the-movie-2013-y4VaBc.jpg',
      title: 'Oggy and the Cockroaches',
      seasonNumber: 1,
      episodeNumber: 2,
      videoLength: '34min 40sec',
      watchPercentage: 44,
    },
    {
      BgImage: 'https://i.etsystatic.com/19463182/r/il/aa6bec/5634913230/il_fullxfull.5634913230_mwog.jpg',
      title: 'Pokémon: The Movie',
      seasonNumber: 4,
      episodeNumber: 6,
      videoLength: '49min 11sec',
      watchPercentage: 83,
    },
    {
      BgImage: 'https://mcswebsites.blob.core.windows.net/1013/Event_9483//DBZ-BoG_Banner-1x1-EN_1&2MAR-EXT-hd.jpg',
      title: 'Dragon Ball Z: Battle of Gods',
      seasonNumber: 2,
      episodeNumber: 8,
      videoLength: '41min 09sec',
      watchPercentage: 69,
    },
    {
      BgImage: 'https://images.jdmagicbox.com/comp/jd_social/news/2018jul17/image-78730-kagp79jvcq.jpg',
      title: 'Ben 10: Secret of the Omnitrix',
      seasonNumber: 5,
      episodeNumber: 1,
      videoLength: '36min 55sec',
      watchPercentage: 58,
    },
    {
      BgImage:
        'https://rukminim2.flixcart.com/image/480/480/l44hyfk0/poster/p/j/c/large-ninja-hattori-big-size-flex-poster-for-room-md-4293-24x36-original-imagf3j5pyephydr.jpeg?q=90',
      title: 'Ninja Hattori',
      seasonNumber: 3,
      episodeNumber: 10,
      videoLength: '52min 02sec',
      watchPercentage: 91,
    },
    {
      BgImage: 'https://www.animenewsnetwork.com/images/encyc/A11716-646689703.1511463126.jpg',
      title: 'Doraemon: Nobita and the New Steel Troops — Winged Angels',
      seasonNumber: 1,
      episodeNumber: 5,
      videoLength: '39min 27sec',
      watchPercentage: 47,
    },
    {
      BgImage: 'https://i.ytimg.com/vi/G6h5DoFhL9M/maxresdefault.jpg',
      title: 'Perman',
      seasonNumber: 4,
      episodeNumber: 3,
      videoLength: '44min 33sec',
      watchPercentage: 72,
    },
    {
      BgImage: 'https://i.ytimg.com/vi/E9f9BRlaQeg/maxresdefault.jpg',
      title: 'Crayon Shin-chan: Crash! Graffiti Kingdom and Almost Four Heroes',
      seasonNumber: 2,
      episodeNumber: 9,
      videoLength: '48min 14sec',
      watchPercentage: 85,
    },
    {
      BgImage: 'https://i.pinimg.com/736x/19/4e/25/194e2595f60180165885277907a94c60.jpg',
      title: "Doraemon: Nobita's Birth of Japan 2016",
      seasonNumber: 5,
      episodeNumber: 4,
      videoLength: '37min 49sec',
      watchPercentage: 63,
    },
    {
      BgImage:
        'https://m.media-amazon.com/images/S/pv-target-images/8efcdd638a39be25aa728a1431504e846fae685203e6ec5cc183df52e369009e.png',
      title: 'Pokémon the Movie: I Choose You!',
      seasonNumber: 3,
      episodeNumber: 6,
      videoLength: '45min 21sec',
      watchPercentage: 79,
    },
  ];

  return (
    <section className="w-full rounded-xl flex flex-col gap-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl lg:text-3xl text-white font-bold">Continue Watching</h2>
        <div className="px-2 py-1 bg-gray-500 rounded-lg text-white lg:text-2xl">See All</div>
      </div>
      <div className="vids-container flex gap-3 overflow-x-auto">
        {shows.map((show, index) => {
          return (
            <div
              key={index}
              style={{
                backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0), rgba(0,0,0,0), rgba(0,0,0,0.4) 100%),url(${show.BgImage})`,
              }}
              className="w-80 h-50 2xl:w-130 2xl:h-80 rounded-xl bg-cover bg-center relative p-2 shrink-0"
            >
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <h2 className="text-xl 2xl:text-3xl font-bold text-shadow-xs text-shadow-black mb-2">{show.title}</h2>
                <div className="flex justify-between items-center">
                  <div className="border border-white/50 backdrop-blur-md bg-white/10 w-fit text-[10px] px-2 py-1 rounded-3xl text-shadow-sm text-shadow-[#00000067]">
                    S{show.seasonNumber}, Ep-{show.episodeNumber}
                  </div>
                  <div className="text-xs">{show.videoLength}</div>
                </div>
                <div className="w-full h-1 rounded-xl bg-gray-300 mt-3">
                  <div
                    style={{ width: `${show.watchPercentage}%` }}
                    className={`h-1 rounded-xl bg-purple-500 mt-3`}
                  ></div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Section1;

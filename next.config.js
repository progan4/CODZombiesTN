/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "placehold.co", pathname: "/**" },
      { protocol: "https", hostname: "static.wikia.nocookie.net", pathname: "/**" },
      { protocol: "https", hostname: "apu.education", pathname: "/**" },
      { protocol: "https", hostname: "gamerspotstorage01.s3.ap-south-1.amazonaws.com", pathname: "/**" },
      { protocol: "https", hostname: "preview.redd.it", pathname: "/**" },
      { protocol: "https", hostname: "i.redd.it", pathname: "/**" },
      { protocol: "https", hostname: "upload.wikimedia.org", pathname: "/**" },
      { protocol: "https", hostname: "callofdutymaps.com", pathname: "/**" },
      { protocol: "https", hostname: "images.steamusercontent.com", pathname: "/**" },
      { protocol: "https", hostname: "image.pngaaa.com", pathname: "/**" },
      { protocol: "https", hostname: "cdnb.artstation.com", pathname: "/**" },
      { protocol: "https", hostname: "images.squarespace-cdn.com", pathname: "/**" },
      { protocol: "https", hostname: "gameranx.com", pathname: "/**" },
      { protocol: "https", hostname: "www.zombacus.com", pathname: "/**" },
      { protocol: "https", hostname: "imgsvc.trackercdn.com", pathname: "/**" },
    ],
  },
};
module.exports = nextConfig;

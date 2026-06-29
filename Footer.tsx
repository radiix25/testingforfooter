import React from 'react'
import { Link } from '@tanstack/react-router'

const youtubeVlogs = [
  {
    id: 1,
    title: 'Beachfront Lot Tour - Guinayangan, Quezon',
    thumbnail: 'https://img.youtube.com/vi/qwtJ3YkmLg4/maxresdefault.jpg',
    url: 'https://www.youtube.com/watch?v=qwtJ3YkmLg4',
  },
  {
    id: 2,
    title: 'Farm Lot Walk-through - Tagkawayan,Quezon',
    thumbnail: 'https://img.youtube.com/vi/JKwyvtJ5K-k/maxresdefault.jpg',
    url: 'https://www.youtube.com/watch?v=JKwyvtJ5K-k',
  },
  {
    id: 3,
    title: 'Subdivided Beach Lot - Capalonga, Camarines Sure',
    thumbnail: 'https://img.youtube.com/vi/G8g19BTZF58/maxresdefault.jpg',
    url: 'https://www.youtube.com/watch?v=G8g19BTZF58',
  },
]

export default function Footer(): JSX.Element {
  return (
    <footer className="bg-gray-900 text-gray-300">
      {/* YouTube Vlogs Section */}
      <div className="border-b border-gray-800 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-8 bg-red-600 rounded flex items-center justify-center">
              <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor">
                <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.3 31.3 0 0 0 0 12a31.3 31.3 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31.3 31.3 0 0 0 24 12a31.3 31.3 0 0 0-.5-5.8zM9.8 15.5V8.5l6.3 3.5-6.3 3.5z" />
              </svg>
            </div>
            <h3 className="text-white font-bold text-xl">Property Vlogs</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {youtubeVlogs.map((vlog) => (
              <a
                key={vlog.id}
                href={vlog.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative rounded-xl overflow-hidden aspect-video block"
              >
                <img
                  src={vlog.thumbnail}
                  alt={vlog.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                    <svg className="w-6 h-6 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/80">
                  <p className="text-white text-sm font-medium line-clamp-2">{vlog.title}</p>
                </div>
              </a>
            ))}
          </div>
          <div className="mt-4 text-center">
            <a
              href="https://www.youtube.com/@jeffreyespalmadofarmlot."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-red-400 hover:text-red-300 font-medium text-sm"
            >
              View All Videos on YouTube →
            </a>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* About Us */}
            <div className="md:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-teal-500 to-emerald-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-lg">P</span>
                </div>
                <div>
                  <div className="font-bold text-white leading-tight">Dagsang Biyaya Blue Horizon Property</div>
                  <div className="text-teal-400 text-xs leading-tight">Beach & Farm Lots</div>
                </div>
              </div>
              <h4 className="text-white font-semibold mb-3">About Us</h4>
              <p className="text-gray-400 text-sm leading-relaxed mb-4">
                Paraiso Properties is your trusted partner in finding the perfect beach lot, farm lot, or
                investment property in the Philippines. With years of experience and a passion for connecting
                people with their dream properties, we specialize in premium real estate across the most
                beautiful locations in the archipelago. Our team is dedicated to making your property ownership
                journey seamless, transparent, and rewarding.
              </p>
              <div className="flex gap-3">
                <a
                  href="https://www.facebook.com/jeffrey.espalmado"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 bg-blue-600 hover:bg-blue-700 rounded-lg flex items-center justify-center transition-colors"
                >
                  <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.1C24 5.4 18.6 0 12 0S0 5.4 0 12.1c0 6 4.4 11 10.1 11.9v-8.4H7.1v-3.5h3V9.4c0-3 1.8-4.6 4.5-4.6 1.3 0 2.7.2 2.7.2v2.9h-1.5c-1.5 0-1.9.9-1.9 1.9v2.2h3.3l-.5 3.5h-2.8V24C19.6 23.1 24 18.1 24 12.1z" />
                  </svg>
                </a>
                <a
                  href="https://www.youtube.com/@jeffreyespalmadofarmlot."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 bg-red-600 hover:bg-red-700 rounded-lg flex items-center justify-center transition-colors"
                >
                  <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.3 31.3 0 0 0 0 12a31.3 31.3 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31.3 31.3 0 0 0 24 12a31.3 31.3 0 0 0-.5-5.8zM9.8 15.5V8.5l6.3 3.5-6.3 3.5z" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-white font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2">
                <li><Link to="/" className="text-gray-400 hover:text-teal-400 text-sm transition-colors">Home</Link></li>
                <li><Link to="/properties" className="text-gray-400 hover:text-teal-400 text-sm transition-colors">All Properties</Link></li>
                <li><Link to="/properties?type=Beach+Lot" className="text-gray-400 hover:text-teal-400 text-sm transition-colors">Beach Lots</Link></li>
                <li><Link to="/properties?type=Farm+Lot" className="text-gray-400 hover:text-teal-400 text-sm transition-colors">Farm Lots</Link></li>
                <li><Link to="/properties?type=Investment+Lot" className="text-gray-400 hover:text-teal-400 text-sm transition-colors">Investment Lots</Link></li>
                <li><Link to="/schedule" className="text-gray-400 hover:text-teal-400 text-sm transition-colors">Schedule a Visit</Link></li>
                <li><Link to="/contact" className="text-gray-400 hover:text-teal-400 text-sm transition-colors">Contact Us</Link></li>
              </ul>
            </div>

            {/* Contact Us */}
            <div>
              <h4 className="text-white font-semibold mb-4">Contact Us</h4>
              <div className="space-y-3">
                <div className="flex items-start gap-2">
                  <svg className="w-4 h-4 text-teal-400 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <span className="text-gray-400 text-sm">+63 909 247 0689</span>
                </div>
                <div className="flex items-start gap-2">
                  <svg className="w-4 h-4 text-teal-400 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <span className="text-gray-400 text-sm">bradanddash@gmail.com</span>
                </div>
                <div className="flex items-start gap-2">
                  <svg className="w-4 h-4 text-teal-400 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span className="text-gray-400 text-sm">Maharlika Highway Sitio Hugos Brgy. Sta. Maria Calauag, Quezon</span>
                </div>
                <div className="flex gap-2 pt-2">
                  <a
                    href="viber://chat?number=%2B639171234567"
                    className="flex items-center gap-1.5 bg-purple-600 hover:bg-purple-700 text-white px-3 py-1.5 rounded-lg text-xs font-medium transition-colors"
                  >
                    <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M11.4 0C5.5 0 .8 4.5.8 10.2c0 3.1 1.4 5.9 3.7 7.8v3.7l3.4-1.9c1 .3 2 .4 3.1.4 5.9 0 10.6-4.5 10.6-10.2C21.6 4.5 17.3 0 11.4 0zm5.8 14.5l-1.4-1c-.4-.3-.9-.2-1.2.2l-.6.7c-.3.4-.8.5-1.2.3-1.3-.7-2.8-2.1-3.5-3.5-.2-.4-.1-.9.3-1.2l.7-.6c.4-.3.5-.8.2-1.2l-1-1.4c-.3-.4-.9-.5-1.3-.2-1.6 1.2-2 3.3-.9 5.2 1.3 2.3 3.7 4.7 6 5.9 1.9 1 4 .6 5.2-.9.3-.4.2-1-.3-1.3z" />
                    </svg>
                    Viber
                  </a>
                  <a
                    href="https://m.me/ParaisoProperties"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 bg-blue-500 hover:bg-blue-600 text-white px-3 py-1.5 rounded-lg text-xs font-medium transition-colors"
                  >
                    <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 0C5.4 0 0 5.1 0 11.4c0 3.6 1.7 6.8 4.5 9v4.6l4.3-2.4c1.1.3 2.2.5 3.4.5 6.6 0 12-5.1 12-11.4C24 5.1 18.6 0 12 0zm1.2 15.3l-3.1-3.3-6 3.3 6.6-7 3.1 3.3 6-3.3-6.6 7z" />
                    </svg>
                    Messenger
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Dagsang Biyaya Blue Horizon Property. All rights reserved.
          </p>
          <p className="text-gray-600 text-xs">
            Licensed Real Estate Broker · PRC License No. 0000000
          </p>
        </div>
      </div>
    </footer>
  )
}

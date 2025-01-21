'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';

const stats = [
  { 
    label: 'Active Users',
    value: 100000
  },
  { 
    label: 'Photos Analyzed', 
    value: 5000000
  },
  { 
    label: 'Calories Tracked',
    value: 25000000
  },
];

const celebrities = [
  { 
    name: 'Chris Hemsworth',
    role: 'Actor',
    image: '/celebs/chris-hemsworth.jpg'
  },
  { 
    name: 'Serena Williams',
    role: 'Athlete', 
    image: '/celebs/serena-williams.jpg'
  },
  { 
    name: 'Gordon Ramsay',
    role: 'Chef',
    image: '/celebs/gordon-ramsay.jpg'
  },
  { 
    name: 'Jennifer Lopez',
    role: 'Artist',
    image: '/celebs/jennifer-lopez.jpg'
  },
  { 
    name: 'Cristiano Ronaldo',
    role: 'Athlete',
    image: '/celebs/cristiano-ronaldo.jpg'
  },
  { 
    name: 'Dwayne Johnson',
    role: 'Actor',
    image: '/celebs/dwayne-johnson.jpg'
  },
  { 
    name: 'Lady Gaga',
    role: 'Artist',
    image: '/celebs/lady-gaga.jpg'
  },
  { 
    name: 'Lewis Hamilton',
    role: 'F1 Driver',
    image: '/celebs/lewis-hamilton.jpg'
  },
];

export function ClientsSection() {
  const [counts, setCounts] = useState(stats.map(() => 0));

  useEffect(() => {
    const intervals = stats.map((stat, index) => {
      return setInterval(() => {
        setCounts(prevCounts => {
          const newCounts = [...prevCounts];
          if (newCounts[index] < stat.value) {
            newCounts[index] = Math.min(
              newCounts[index] + Math.ceil(stat.value / 100),
              stat.value
            );
          }
          return newCounts;
        });
      }, 20);
    });

    return () => intervals.forEach(clearInterval);
  }, []);

  return (
    <div className="py-24 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Stats */}
        {/* <div className="grid grid-cols-1 gap-8 sm:grid-cols-3 mb-16">
          {stats.map((stat, index) => (
            <div 
              key={stat.label}
              className="text-center opacity-0 translate-y-4 animate-fade-in"
              style={{animationDelay: `${index * 200}ms`}}
            >
              <div className="flex flex-col items-center">
                <div className="text-4xl font-bold text-orange-500 mb-2">
                  {counts[index].toLocaleString()}+
                </div>
                <div className="text-gray-600 dark:text-gray-400">{stat.label}</div>
              </div>
            </div>
          ))}
        </div> */}

        {/* Celebrity Marquee */}
        <div className="relative overflow-hidden py-12">
          <div className="absolute inset-0 bg-gradient-to-r from-white via-transparent to-white dark:from-gray-900 dark:to-gray-900 z-10" />
          <div className="flex space-x-12 whitespace-nowrap animate-marquee">
            {[...celebrities, ...celebrities].map((celeb, index) => (
              <div
                key={index}
                className="flex flex-col items-center justify-center px-8"
              >
                <div className="w-20 h-20 rounded-full overflow-hidden mb-3">
                  <Image
                    src={celeb.image}
                    alt={celeb.name}
                    width={80}
                    height={80}
                    className="object-cover w-full h-full"
                  />
                </div>
                <div className="text-lg font-semibold text-gray-900 dark:text-white">
                  {celeb.name}
                </div>
                <div className="text-sm text-gray-500 dark:text-gray-400">
                  {celeb.role}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(1rem);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes marquee {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }
        .animate-fade-in {
          animation: fade-in 0.6s ease-out forwards;
        }
        .animate-marquee {
          animation: marquee 20s linear infinite;
        }
      `}</style>
    </div>
  );
}

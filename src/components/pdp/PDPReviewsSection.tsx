/**
 * CRAVIES - PDP Reviews Section Component
 * 
 * @developer Juns Sashu
 * @copyright © 2025 Juns Sashu. All rights reserved.
 * 
 * Product detail page reviews section
 */

import React, { useState } from 'react';
import Typography from '../ui/Typography';
import Button from '../ui/Button';
import { CheckCircle, ThumbsUp, ThumbsDown, Star } from 'lucide-react';

interface Review {
  id: number;
  name: string;
  initials: string;
  isVerified: boolean;
  rating: number;
  recommends: boolean;
  comment: string;
  helpful: number;
  notHelpful: number;
  timeAgo: string;
}

export const PDPReviewsSection: React.FC = () => {
  const [selectedSort, setSelectedSort] = useState('Photos & Videos');

  const ratingBreakdown = [
    { stars: 5, count: 6, percentage: 100 },
    { stars: 4, count: 0, percentage: 0 },
    { stars: 3, count: 0, percentage: 0 },
    { stars: 2, count: 0, percentage: 0 },
    { stars: 1, count: 0, percentage: 0 },
  ];

  const reviews: Review[] = [
    {
      id: 1,
      name: 'Sarah Smith',
      initials: 'SS',
      isVerified: true,
      rating: 5,
      recommends: true,
      comment: 'Absolutely love CRAVIES! The chocolate flavor tastes just like my childhood favorite but without all the sugar. My kids love it too and I feel good giving it to them for breakfast.',
      helpful: 12,
      notHelpful: 0,
      timeAgo: '2 days ago'
    },
    {
      id: 2,
      name: 'Michael Johnson',
      initials: 'MJ',
      isVerified: true,
      rating: 5,
      recommends: true,
      comment: 'Finally, a healthy cereal that actually tastes good! The protein content keeps me full until lunch. Subscription is super convenient.',
      helpful: 8,
      notHelpful: 1,
      timeAgo: '1 week ago'
    },
    {
      id: 3,
      name: 'Emily Davis',
      initials: 'ED',
      isVerified: true,
      rating: 5,
      recommends: true,
      comment: 'Game changer for my morning routine. No sugar crash, great taste, and the subscription means I never run out. Highly recommend!',
      helpful: 15,
      notHelpful: 0,
      timeAgo: '2 weeks ago'
    }
  ];

  return (
    <section className="py-12 md:py-20 bg-white">
      <div className="container-mobile">
        {/* Main headline - takes 95% of screen width */}
        <div className="w-[95%] mx-auto mb-12">
          <Typography 
            variant="h1" 
            className="font-display text-3xl md:text-5xl lg:text-6xl font-bold text-text-dark text-center md:text-left"
          >
            100% DE CLIENTS SATISFAITS, ET VOUS ?
          </Typography>
        </div>

        {/* Rating and Stats Grid - 4 equal columns */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Column 1: Rating with stars and text */}
          <div className="flex flex-col">
            <div className="flex items-center gap-2 mb-2">
              <Typography variant="h2" className="font-display text-4xl font-bold text-text-dark">
                5.0
              </Typography>
              <div className="flex">
                {[1, 2, 3, 4, 5].map((star) => (
                  <svg key={star} className="w-5 h-5 text-primary-yellow fill-current" viewBox="0 0 20 20">
                    <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/>
                  </svg>
                ))}
              </div>
            </div>
            <Typography variant="small" className="text-gray-600 text-sm">
              Based on 6 reviews
            </Typography>

            {/* Rating Breakdown */}
            <div className="space-y-2 mt-4">
              {ratingBreakdown.map((rating) => (
                <div key={rating.stars} className="flex items-center gap-2">
                  <div className="flex items-center gap-1 min-w-[30px]">
                    <Typography variant="small" className="text-text-dark text-sm">
                      {rating.stars}
                    </Typography>
                    <svg className="w-3 h-3 text-primary-yellow fill-current" viewBox="0 0 20 20">
                      <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/>
                    </svg>
                  </div>
                  <div className="flex-1 bg-gray-200 rounded-full h-2 overflow-hidden">
                    <div 
                      className="bg-primary-yellow h-full rounded-full transition-all duration-300"
                      style={{ width: `${rating.percentage}%` }}
                    />
                  </div>
                  <Typography variant="small" className="text-gray-600 text-xs min-w-[15px] text-right">
                    {rating.count}
                  </Typography>
                </div>
              ))}
            </div>
          </div>

          {/* Column 2: Recommendation */}
          <div className="flex flex-col">
            <Typography variant="h2" className="font-display text-3xl font-bold text-text-dark mb-2">
              100%
            </Typography>
            <Typography variant="small" className="text-gray-600 text-sm">
              would recommend this product
            </Typography>
          </div>

          {/* Column 3: Empty */}
          <div></div>

          {/* Column 4: Empty */}
          <div></div>
        </div>

        {/* Powered by text */}
        <div className="flex justify-end mb-4">
          <Typography variant="small" className="text-gray-500 text-xs flex items-center gap-2">
            Powered by 
            <span className="font-semibold">Okendo</span>
          </Typography>
        </div>

        {/* Gray divider line */}
        <div className="w-full h-px bg-gray-300 mb-6"></div>

        {/* Filter and Write Review Buttons - Full width with space-between */}
        <div className="w-full flex flex-col md:flex-row justify-between gap-4 mb-6">
          <Button 
            variant="primary"
            size="medium"
            className="bg-action-green hover:bg-green-600 inline-flex items-center justify-center gap-2"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
            </svg>
            FILTRES
          </Button>
          
          <Button 
            variant="secondary"
            size="medium"
            className="bg-neutral-orange hover:bg-orange-600"
          >
            WRITE A REVIEW
          </Button>
        </div>

        {/* Reviews count and Sort dropdown */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <Typography variant="body" className="text-text-dark font-medium">
            6 reviews
          </Typography>
          
          <div className="flex items-center gap-3">
            <Typography variant="small" className="text-gray-600">
              Sort
            </Typography>
            <select 
              value={selectedSort}
              onChange={(e) => setSelectedSort(e.target.value)}
              className="bg-transparent text-text-dark text-sm font-medium appearance-none pr-6 cursor-pointer focus:outline-none"
            >
              <option value="Photos & Videos">Photos & Videos</option>
              <option value="Most Recent">Most Recent</option>
              <option value="Highest Rating">Highest Rating</option>
              <option value="Lowest Rating">Lowest Rating</option>
              <option value="Most Helpful">Most Helpful</option>
            </select>
            <svg className="w-4 h-4 text-text-dark -ml-5 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>

        {/* Customer Review Cards */}
        <div className="mt-8 space-y-6">
          {reviews.map((review) => (
            <div key={review.id} className="w-full bg-white">
              <div className="grid grid-cols-1 md:grid-cols-[1fr_2fr_1fr] gap-6">
                {/* Column 1: Customer Info */}
                <div className="border-2 border-text-black rounded-xl p-4 flex flex-col">
                  <div className="flex items-start gap-3">
                    {/* Pink circle with initials */}
                    <div className="w-12 h-12 bg-playful-pink rounded-full flex items-center justify-center flex-shrink-0">
                      <Typography variant="body" className="text-white font-bold text-sm">
                        {review.initials}
                      </Typography>
                    </div>
                    <div className="flex flex-col">
                      {/* Customer name */}
                      <Typography variant="body" className="text-text-dark font-semibold">
                        {review.name}
                      </Typography>
                      {/* Verified buyer tag */}
                      {review.isVerified && (
                        <div className="flex items-center gap-1 mt-1">
                          <Typography variant="small" className="text-action-green text-xs">
                            Verified Buyer
                          </Typography>
                          <CheckCircle className="w-4 h-4 text-action-green" />
                        </div>
                      )}
                    </div>
                  </div>
                  
                  {/* Recommends this product */}
                  {review.recommends && (
                    <div className="flex items-center gap-2 mt-4">
                      <Star className="w-4 h-4 text-action-green fill-current" />
                      <Typography variant="small" className="text-text-dark text-sm">
                        I recommend this product
                      </Typography>
                    </div>
                  )}
                </div>

                {/* Column 2: Review Content (takes up half the grid width) */}
                <div className="flex flex-col">
                  {/* Star rating */}
                  <div className="flex mb-3">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <svg 
                        key={star} 
                        className={`w-5 h-5 ${star <= review.rating ? 'text-primary-yellow' : 'text-gray-300'} fill-current`} 
                        viewBox="0 0 20 20"
                      >
                        <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/>
                      </svg>
                    ))}
                  </div>
                  
                  {/* Comment */}
                  <Typography variant="body" className="text-text-dark mb-4">
                    {review.comment}
                  </Typography>
                  
                  {/* Was this helpful? */}
                  <div className="flex items-center gap-4">
                    <Typography variant="small" className="text-gray-600 text-sm">
                      Was this helpful?
                    </Typography>
                    <div className="flex items-center gap-3">
                      <button className="flex items-center gap-1 hover:opacity-80 transition-opacity">
                        <ThumbsUp className="w-4 h-4 text-gray-600" />
                        <Typography variant="small" className="text-gray-600 text-sm">
                          {review.helpful}
                        </Typography>
                      </button>
                      <button className="flex items-center gap-1 hover:opacity-80 transition-opacity">
                        <ThumbsDown className="w-4 h-4 text-gray-600" />
                        <Typography variant="small" className="text-gray-600 text-sm">
                          {review.notHelpful}
                        </Typography>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Column 3: Time */}
                <div className="flex justify-start md:justify-end">
                  <Typography variant="small" className="text-gray-500 text-sm">
                    {review.timeAgo}
                  </Typography>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* See More Reviews Button */}
        <div className="flex justify-center mt-8">
          <Button 
            variant="primary"
            size="large"
            className="bg-action-green hover:bg-green-600"
          >
            SEE MORE REVIEWS
          </Button>
        </div>
      </div>
    </section>
  );
};

export default PDPReviewsSection;
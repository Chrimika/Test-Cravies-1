/**
 * CRAVIES - Video Content Section Component
 * 
 * @developer Juns Sashu
 * @copyright © 2025 Juns Sashu. All rights reserved.
 * 
 * Video content showcase section with horizontal scroll
 */

import React from 'react';
import { SectionLayout } from '../layout';
import { UniversalCard, getImageByDescription } from '../common';

export const VideoContentSection: React.FC = () => {
  const videos = [
    {
      imageDescription: "CRAVIES box opening",
      instagramHandle: "@PSEUDO_INSTA"
    },
    {
      imageDescription: "Cereal bowl with berries",
      instagramHandle: "@PSEUDO_INSTA"
    },
    {
      imageDescription: "Hands eating cereal", 
      instagramHandle: "@PSEUDO_INSTA"
    },
    {
      imageDescription: "Yellow bowl with cereal",
      instagramHandle: "@PSEUDO_INSTA"
    },
    {
      imageDescription: "Person enjoying CRAVIES",
      instagramHandle: "@PSEUDO_INSTA"
    },
    {
      imageDescription: "Morning cereal ritual",
      instagramHandle: "@PSEUDO_INSTA"
    },
    {
      imageDescription: "CRAVIES with milk pouring",
      instagramHandle: "@PSEUDO_INSTA"
    },
    {
      imageDescription: "Colorful cereal close-up",
      instagramHandle: "@PSEUDO_INSTA"
    },
    {
      imageDescription: "Happy breakfast moment",
      instagramHandle: "@PSEUDO_INSTA"
    },
    {
      imageDescription: "CRAVIES lifestyle shot",
      instagramHandle: "@PSEUDO_INSTA"
    },
  ];

  return (
    <SectionLayout
      title="SPOILER: THEY DIDN'T STOP AT ONE BOWL."
      backgroundColor="bg-action-green"
      containerWidth="full"
      layout="centered"
      titleColor="text-white"
    >

      {/* Horizontal scrollable video row - left placeholder for padding simulation */}
      <div className="overflow-x-auto scrollbar-hide">
        <div className="flex gap-6">
          {/* Left placeholder for padding simulation */}
          <div className="flex-shrink-0 w-4 md:w-6 lg:w-8"></div>
          {videos.map((video, index) => (
            <UniversalCard
              key={index}
              variant="video"
              title={video.imageDescription}
              image={getImageByDescription(video.imageDescription, 300, 400)}
              imageAlt={video.imageDescription}
              instagramHandle={video.instagramHandle}
            />
          ))}
          {/* Right placeholder for padding simulation */}
          <div className="flex-shrink-0 w-4 md:w-6 lg:w-8"></div>
        </div>
      </div>
    </SectionLayout>
  );
};

export default VideoContentSection;
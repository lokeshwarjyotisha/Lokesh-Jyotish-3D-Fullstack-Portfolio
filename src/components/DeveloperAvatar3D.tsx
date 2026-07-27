import React from 'react';
import { DeveloperWorkstation3D } from './DeveloperWorkstation3D';

interface DeveloperAvatar3DProps {
  currentSection: string;
}

export const DeveloperAvatar3D: React.FC<DeveloperAvatar3DProps> = ({ currentSection }) => {
  return <DeveloperWorkstation3D currentSection={currentSection} />;
};

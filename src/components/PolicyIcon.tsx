import React from 'react';
import { Briefcase, GraduationCap, HeartPulse, Scale, Sprout, Users } from 'lucide-react';
import { PolicyPillar } from '../data/partyData';

interface PolicyIconProps {
  iconKey: PolicyPillar['iconKey'];
  className?: string;
}

export const PolicyIcon: React.FC<PolicyIconProps> = ({ iconKey, className = 'h-5 w-5' }) => {
  switch (iconKey) {
    case 'GraduationCap':
      return <GraduationCap className={className} />;
    case 'HeartPulse':
      return <HeartPulse className={className} />;
    case 'Sprout':
      return <Sprout className={className} />;
    case 'Briefcase':
      return <Briefcase className={className} />;
    case 'Scale':
      return <Scale className={className} />;
    case 'Users':
      return <Users className={className} />;
  }
};

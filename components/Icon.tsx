import React from 'react';
import { 
  PenTool, 
  Hammer, 
  Armchair, 
  ClipboardList, 
  Box, 
  CheckCircle,
  Phone,
  Mail,
  MapPin,
  Menu,
  X,
  ArrowRight,
  Instagram,
  Facebook,
  Linkedin,
  MessageCircle
} from 'lucide-react';

interface IconProps {
  name: string;
  className?: string;
  size?: number;
}

export const Icon: React.FC<IconProps> = ({ name, className = "", size = 24 }) => {
  const icons: Record<string, React.ElementType> = {
    'pen-tool': PenTool,
    'hammer': Hammer,
    'sofa': Armchair,
    'clipboard-list': ClipboardList,
    'box': Box,
    'check-circle': CheckCircle,
    'phone': Phone,
    'mail': Mail,
    'map-pin': MapPin,
    'menu': Menu,
    'x': X,
    'arrow-right': ArrowRight,
    'instagram': Instagram,
    'facebook': Facebook,
    'linkedin': Linkedin,
    'message-circle': MessageCircle
  };

  const LucideIcon = icons[name] || Box;

  return <LucideIcon className={className} size={size} />;
};
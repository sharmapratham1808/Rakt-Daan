import React, { useRef, useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Heart, Share2, Download, Droplets, Trophy } from 'lucide-react';
import html2canvas from 'html2canvas';
import QRCode from 'qrcode';
import { toast } from 'sonner';

interface SocialShareCardProps {
  donorName: string;
  profilePicture?: string;
  totalDonations: number;
  livesImpacted: number;
  template?: 'classic' | 'modern' | 'minimal';
  onShare?: (imageBlob: Blob) => void;
}

const TEMPLATES = {
  classic: {
    gradient: 'from-red-500 via-red-600 to-red-700',
    accent: 'text-red-100',
    badge: 'bg-red-800/30 text-red-100',
    icon: 'text-red-200'
  },
  modern: {
    gradient: 'from-red-600 via-pink-600 to-rose-600',
    accent: 'text-pink-100',
    badge: 'bg-pink-800/30 text-pink-100',
    icon: 'text-pink-200'
  },
  minimal: {
    gradient: 'from-gray-800 via-red-900 to-black',
    accent: 'text-gray-100',
    badge: 'bg-gray-800/30 text-gray-100',
    icon: 'text-gray-200'
  }
};

export const SocialShareCard = ({ 
  donorName, 
  profilePicture, 
  totalDonations, 
  livesImpacted,
  template = 'classic',
  onShare 
}: SocialShareCardProps) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [qrCodeDataUrl, setQrCodeDataUrl] = useState<string>('');
  const [isGenerating, setIsGenerating] = useState(false);

  const templateStyle = TEMPLATES[template];

  React.useEffect(() => {
    // Generate QR code
    const generateQR = async () => {
      try {
        const appUrl = `${window.location.origin}/donor/${donorName.toLowerCase().replace(/\s+/g, '-')}`;
        const qr = await QRCode.toDataURL(appUrl, {
          width: 80,
          margin: 1,
          color: {
            dark: '#ffffff',
            light: '#00000000'
          }
        });
        setQrCodeDataUrl(qr);
      } catch (error) {
        console.error('Error generating QR code:', error);
      }
    };

    generateQR();
  }, [donorName]);

  const generateImage = async () => {
    if (!cardRef.current) return null;

    setIsGenerating(true);
    try {
      const canvas = await html2canvas(cardRef.current, {
        backgroundColor: null,
        scale: 2,
        logging: false,
        useCORS: true,
        allowTaint: true
      });

      return new Promise<Blob>((resolve, reject) => {
        canvas.toBlob((blob) => {
          if (blob) {
            resolve(blob);
          } else {
            reject(new Error('Failed to generate image'));
          }
        }, 'image/png', 1.0);
      });
    } catch (error) {
      console.error('Error generating image:', error);
      toast.error('Failed to generate share card');
      return null;
    } finally {
      setIsGenerating(false);
    }
  };

  const handleShare = async () => {
    const imageBlob = await generateImage();
    if (!imageBlob) return;

    if (navigator.share && navigator.canShare?.({ files: [new File([imageBlob], 'donation-card.png', { type: 'image/png' })] })) {
      try {
        const file = new File([imageBlob], 'donation-card.png', { type: 'image/png' });
        await navigator.share({
          title: `${donorName} just donated blood! 🩸`,
          text: `I just donated blood and helped save ${livesImpacted} lives! Join me in making a difference. #BloodDonation #RaktDaan #SaveLives`,
          files: [file]
        });
        toast.success('Shared successfully!');
      } catch (error) {
        console.error('Error sharing:', error);
        handleDownload();
      }
    } else {
      handleDownload();
    }

    onShare?.(imageBlob);
  };

  const handleDownload = async () => {
    const imageBlob = await generateImage();
    if (!imageBlob) return;

    const url = URL.createObjectURL(imageBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${donorName.toLowerCase().replace(/\s+/g, '-')}-donation-card.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    
    toast.success('Card downloaded successfully!');
  };

  return (
    <div className="space-y-4">
      {/* Share Card */}
      <div
        ref={cardRef}
        className={`w-[400px] h-[600px] bg-gradient-to-br ${templateStyle.gradient} rounded-2xl p-8 text-white relative overflow-hidden shadow-2xl`}
      >
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-4 right-4 w-32 h-32 rounded-full border-4 border-white/20"></div>
          <div className="absolute bottom-8 left-4 w-24 h-24 rounded-full border-4 border-white/20"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full border-2 border-white/10"></div>
        </div>

        {/* Header */}
        <div className="relative z-10 text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="p-3 bg-white/20 rounded-full backdrop-blur-sm">
              <Heart className="h-8 w-8 text-white" fill="currentColor" />
            </div>
          </div>
          <h1 className="text-2xl font-bold mb-2">Blood Donation Hero</h1>
          <p className={`text-sm ${templateStyle.accent} opacity-90`}>Making a difference, one donation at a time</p>
        </div>

        {/* Donor Info */}
        <div className="relative z-10 text-center mb-8">
          <Avatar className="w-24 h-24 mx-auto mb-4 border-4 border-white/30">
            <AvatarImage src={profilePicture} alt={donorName} />
            <AvatarFallback className="bg-white/20 text-white text-xl font-bold">
              {donorName.split(' ').map(n => n[0]).join('').slice(0, 2)}
            </AvatarFallback>
          </Avatar>
          <h2 className="text-xl font-bold mb-2">{donorName}</h2>
          <Badge className={`${templateStyle.badge} border-none`}>
            <Trophy className="h-3 w-3 mr-1" />
            Life Saver
          </Badge>
        </div>

        {/* Stats */}
        <div className="relative z-10 grid grid-cols-2 gap-4 mb-8">
          <div className="text-center p-4 bg-white/10 rounded-xl backdrop-blur-sm">
            <div className={`inline-flex items-center justify-center w-10 h-10 ${templateStyle.badge} rounded-full mb-2`}>
              <Droplets className="h-5 w-5" />
            </div>
            <div className="text-2xl font-bold">{totalDonations}</div>
            <div className={`text-xs ${templateStyle.accent} opacity-90`}>
              {totalDonations === 1 ? 'Donation' : 'Donations'}
            </div>
          </div>
          <div className="text-center p-4 bg-white/10 rounded-xl backdrop-blur-sm">
            <div className={`inline-flex items-center justify-center w-10 h-10 ${templateStyle.badge} rounded-full mb-2`}>
              <Heart className="h-5 w-5" fill="currentColor" />
            </div>
            <div className="text-2xl font-bold">{livesImpacted}</div>
            <div className={`text-xs ${templateStyle.accent} opacity-90`}>
              {livesImpacted === 1 ? 'Life Impacted' : 'Lives Impacted'}
            </div>
          </div>
        </div>

        {/* QR Code and Logo */}
        <div className="relative z-10 flex items-end justify-between">
          <div className="flex-1">
            <h3 className="text-lg font-bold mb-1">Join Rakt Daan</h3>
            <p className={`text-xs ${templateStyle.accent} opacity-90`}>
              Scan to become a donor
            </p>
          </div>
          {qrCodeDataUrl && (
            <div className="w-16 h-16 bg-white p-1 rounded-lg">
              <img src={qrCodeDataUrl} alt="QR Code" className="w-full h-full" />
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="absolute bottom-4 left-8 right-8 text-center">
          <p className={`text-xs ${templateStyle.accent} opacity-75`}>
            #BloodDonation #RaktDaan #SaveLives
          </p>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-3 justify-center">
        <Button
          onClick={handleShare}
          disabled={isGenerating}
          className="flex-1 bg-red-600 hover:bg-red-700"
        >
          <Share2 className="h-4 w-4 mr-2" />
          {isGenerating ? 'Generating...' : 'Share'}
        </Button>
        <Button
          onClick={handleDownload}
          disabled={isGenerating}
          variant="outline"
          className="flex-1"
        >
          <Download className="h-4 w-4 mr-2" />
          Download
        </Button>
      </div>
    </div>
  );
};
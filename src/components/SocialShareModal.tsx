import React, { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { SocialShareCard } from './SocialShareCard';
import { Palette, Check } from 'lucide-react';

interface SocialShareModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  donorName: string;
  profilePicture?: string;
  totalDonations: number;
  livesImpacted?: number;
}

const TEMPLATES = [
  {
    id: 'classic' as const,
    name: 'Classic Red',
    description: 'Traditional blood donation theme',
    preview: 'from-red-500 to-red-700'
  },
  {
    id: 'modern' as const,
    name: 'Modern Pink',
    description: 'Contemporary gradient design',
    preview: 'from-red-600 to-rose-600'
  },
  {
    id: 'minimal' as const,
    name: 'Minimal Dark',
    description: 'Clean and professional look',
    preview: 'from-gray-800 to-black'
  }
];

export const SocialShareModal = ({
  open,
  onOpenChange,
  donorName,
  profilePicture,
  totalDonations,
  livesImpacted = 0
}: SocialShareModalProps) => {
  const [selectedTemplate, setSelectedTemplate] = useState<'classic' | 'modern' | 'minimal'>('classic');

  // Calculate estimated lives impacted (assuming 1 donation = 3 lives)
  const estimatedLives = livesImpacted || totalDonations * 3;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Palette className="h-5 w-5 text-red-600" />
            Share Your Impact
          </DialogTitle>
        </DialogHeader>

        <div className="grid gap-6 md:grid-cols-2">
          {/* Template Selection */}
          <div className="space-y-4">
            <h3 className="font-semibold text-gray-900">Choose a Template</h3>
            <div className="space-y-3">
              {TEMPLATES.map((template) => (
                <div
                  key={template.id}
                  className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                    selectedTemplate === template.id
                      ? 'border-red-500 bg-red-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                  onClick={() => setSelectedTemplate(template.id)}
                >
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium text-gray-900">{template.name}</h4>
                    {selectedTemplate === template.id && (
                      <Check className="h-5 w-5 text-red-600" />
                    )}
                  </div>
                  
                  {/* Template Preview */}
                  <div className={`h-16 w-full bg-gradient-to-r ${template.preview} rounded-lg mb-2 flex items-center justify-center`}>
                    <div className="text-white text-xs font-medium opacity-90">Preview</div>
                  </div>
                  
                  <p className="text-sm text-gray-600">{template.description}</p>
                </div>
              ))}
            </div>

            {/* Impact Stats */}
            <div className="bg-gradient-to-r from-red-50 to-rose-50 p-4 rounded-lg">
              <h4 className="font-semibold text-gray-900 mb-2">Your Impact</h4>
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Total Donations:</span>
                  <Badge variant="secondary">{totalDonations}</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Lives Impacted:</span>
                  <Badge className="bg-red-100 text-red-800 hover:bg-red-200">
                    {estimatedLives}
                  </Badge>
                </div>
              </div>
              <p className="text-xs text-gray-500 mt-2">
                * Each donation can potentially save up to 3 lives
              </p>
            </div>
          </div>

          {/* Card Preview */}
          <div className="flex justify-center">
            <div className="transform scale-75 origin-top">
              <SocialShareCard
                donorName={donorName}
                profilePicture={profilePicture}
                totalDonations={totalDonations}
                livesImpacted={estimatedLives}
                template={selectedTemplate}
                onShare={() => {
                  // Close modal after sharing
                  onOpenChange(false);
                }}
              />
            </div>
          </div>
        </div>

        <div className="flex justify-end gap-3 pt-4 border-t">
          <Button
            variant="outline"
            onClick={() => onOpenChange(false)}
          >
            Cancel
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
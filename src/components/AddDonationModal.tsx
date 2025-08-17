import React, { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import { format } from 'date-fns';
import { CalendarIcon, Share2 } from 'lucide-react';
import { SocialShareModal } from './SocialShareModal';

interface AddDonationModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess: () => void;
}

export const AddDonationModal = ({ open, onOpenChange, onSuccess }: AddDonationModalProps) => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
  const [totalDonations, setTotalDonations] = useState(0);
  const [userProfile, setUserProfile] = useState<{ full_name?: string } | null>(null);
  const [formData, setFormData] = useState({
    donation_date: format(new Date(), 'yyyy-MM-dd'),
    donation_type: 'whole_blood',
    blood_units: '1.0',
    donation_center: '',
    notes: '',
  });

  // Fetch user profile and donation count when modal opens
  React.useEffect(() => {
    if (open && user) {
      const fetchUserData = async () => {
        try {
          // Get profile
          const { data: profile } = await supabase
            .from('profiles')
            .select('full_name')
            .eq('id', user.id)
            .single();
          
          setUserProfile(profile);

          // Get donation count
          const { count } = await supabase
            .from('donations')
            .select('*', { count: 'exact', head: true })
            .eq('user_id', user.id);
          
          setTotalDonations(count || 0);
        } catch (error) {
          console.error('Error fetching user data:', error);
        }
      };

      fetchUserData();
    }
  }, [open, user]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    setLoading(true);
    try {
      const { error } = await supabase
        .from('donations')
        .insert({
          user_id: user.id,
          donation_date: new Date(formData.donation_date).toISOString(),
          donation_type: formData.donation_type,
          blood_units: parseFloat(formData.blood_units),
          donation_center: formData.donation_center || null,
          notes: formData.notes || null,
        });

      if (error) throw error;

      toast.success('Donation record added successfully!');
      onSuccess();
      
      // Close the donation modal
      onOpenChange(false);
      
      // Show social share modal after a brief delay
      setTimeout(() => {
        setShowShareModal(true);
      }, 500);
      
      // Reset form
      setFormData({
        donation_date: format(new Date(), 'yyyy-MM-dd'),
        donation_type: 'whole_blood',
        blood_units: '1.0',
        donation_center: '',
        notes: '',
      });
    } catch (error) {
      console.error('Error adding donation:', error);
      toast.error('Failed to add donation record');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Add Donation Record</DialogTitle>
          </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="donation_date">Donation Date</Label>
            <Input
              id="donation_date"
              type="date"
              value={formData.donation_date}
              onChange={(e) => setFormData({ ...formData, donation_date: e.target.value })}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="donation_type">Donation Type</Label>
            <Select
              value={formData.donation_type}
              onValueChange={(value) => setFormData({ ...formData, donation_type: value })}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select donation type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="whole_blood">Whole Blood</SelectItem>
                <SelectItem value="platelets">Platelets</SelectItem>
                <SelectItem value="plasma">Plasma</SelectItem>
                <SelectItem value="double_red_cells">Double Red Cells</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="blood_units">Blood Units</Label>
            <Input
              id="blood_units"
              type="number"
              step="0.5"
              min="0.5"
              max="5"
              value={formData.blood_units}
              onChange={(e) => setFormData({ ...formData, blood_units: e.target.value })}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="donation_center">Donation Center</Label>
            <Input
              id="donation_center"
              placeholder="Hospital or blood bank name"
              value={formData.donation_center}
              onChange={(e) => setFormData({ ...formData, donation_center: e.target.value })}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="notes">Notes (Optional)</Label>
            <Textarea
              id="notes"
              placeholder="Any additional notes about this donation"
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              rows={3}
            />
          </div>

          <div className="flex gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={loading}
              className="flex-1 bg-red-600 hover:bg-red-700"
            >
              {loading ? 'Adding...' : 'Add Donation'}
            </Button>
          </div>
        </form>
        </DialogContent>
      </Dialog>

      {/* Social Share Modal */}
      <SocialShareModal
        open={showShareModal}
        onOpenChange={setShowShareModal}
        donorName={userProfile?.full_name || user?.email || 'Anonymous Donor'}
        totalDonations={totalDonations + 1} // +1 for the donation just added
      />
    </>
  );
};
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
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import { format } from 'date-fns';

interface AddHealthRecordModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess: () => void;
}

export const AddHealthRecordModal = ({ open, onOpenChange, onSuccess }: AddHealthRecordModalProps) => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    recorded_date: format(new Date(), 'yyyy-MM-dd'),
    systolic_bp: '',
    diastolic_bp: '',
    hemoglobin_level: '',
    weight: '',
    pulse_rate: '',
    temperature: '',
    notes: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    setLoading(true);
    try {
      const { error } = await supabase
        .from('health_records')
        .insert({
          user_id: user.id,
          recorded_date: new Date(formData.recorded_date).toISOString(),
          systolic_bp: formData.systolic_bp ? parseInt(formData.systolic_bp) : null,
          diastolic_bp: formData.diastolic_bp ? parseInt(formData.diastolic_bp) : null,
          hemoglobin_level: formData.hemoglobin_level ? parseFloat(formData.hemoglobin_level) : null,
          weight: formData.weight ? parseFloat(formData.weight) : null,
          pulse_rate: formData.pulse_rate ? parseInt(formData.pulse_rate) : null,
          temperature: formData.temperature ? parseFloat(formData.temperature) : null,
          notes: formData.notes || null,
        });

      if (error) throw error;

      toast.success('Health record added successfully!');
      onSuccess();
      
      // Reset form
      setFormData({
        recorded_date: format(new Date(), 'yyyy-MM-dd'),
        systolic_bp: '',
        diastolic_bp: '',
        hemoglobin_level: '',
        weight: '',
        pulse_rate: '',
        temperature: '',
        notes: '',
      });
    } catch (error) {
      console.error('Error adding health record:', error);
      toast.error('Failed to add health record');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Add Health Record</DialogTitle>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="recorded_date">Date</Label>
            <Input
              id="recorded_date"
              type="date"
              value={formData.recorded_date}
              onChange={(e) => setFormData({ ...formData, recorded_date: e.target.value })}
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="systolic_bp">Systolic BP (mmHg)</Label>
              <Input
                id="systolic_bp"
                type="number"
                placeholder="120"
                value={formData.systolic_bp}
                onChange={(e) => setFormData({ ...formData, systolic_bp: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="diastolic_bp">Diastolic BP (mmHg)</Label>
              <Input
                id="diastolic_bp"
                type="number"
                placeholder="80"
                value={formData.diastolic_bp}
                onChange={(e) => setFormData({ ...formData, diastolic_bp: e.target.value })}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="hemoglobin_level">Hemoglobin (g/dL)</Label>
              <Input
                id="hemoglobin_level"
                type="number"
                step="0.1"
                placeholder="13.5"
                value={formData.hemoglobin_level}
                onChange={(e) => setFormData({ ...formData, hemoglobin_level: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="weight">Weight (kg)</Label>
              <Input
                id="weight"
                type="number"
                step="0.1"
                placeholder="70.5"
                value={formData.weight}
                onChange={(e) => setFormData({ ...formData, weight: e.target.value })}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="pulse_rate">Pulse Rate (bpm)</Label>
              <Input
                id="pulse_rate"
                type="number"
                placeholder="72"
                value={formData.pulse_rate}
                onChange={(e) => setFormData({ ...formData, pulse_rate: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="temperature">Temperature (°C)</Label>
              <Input
                id="temperature"
                type="number"
                step="0.1"
                placeholder="98.6"
                value={formData.temperature}
                onChange={(e) => setFormData({ ...formData, temperature: e.target.value })}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="notes">Notes (Optional)</Label>
            <Textarea
              id="notes"
              placeholder="Any additional health notes or observations"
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
              className="flex-1 bg-blue-600 hover:bg-blue-700"
            >
              {loading ? 'Adding...' : 'Add Record'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};
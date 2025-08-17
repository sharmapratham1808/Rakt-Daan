import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/integrations/supabase/client';
import { format, differenceInDays, addDays } from 'date-fns';
import { 
  Heart, 
  Droplets, 
  Calendar, 
  TrendingUp, 
  Activity,
  Clock,
  AlertCircle,
  CheckCircle,
  Plus,
  BarChart3,
  Share2
} from 'lucide-react';
import { toast } from 'sonner';
import { AddDonationModal } from './AddDonationModal';
import { AddHealthRecordModal } from './AddHealthRecordModal';
import { SocialShareModal } from './SocialShareModal';

interface Donation {
  id: string;
  donation_date: string;
  donation_type: string;
  blood_units: number;
  donation_center?: string;
  notes?: string;
}

interface HealthRecord {
  id: string;
  recorded_date: string;
  systolic_bp?: number;
  diastolic_bp?: number;
  hemoglobin_level?: number;
  weight?: number;
  pulse_rate?: number;
  temperature?: number;
  notes?: string;
}

interface Profile {
  blood_type?: string;
  full_name?: string;
}

export const HealthDashboard = () => {
  const { user } = useAuth();
  const [donations, setDonations] = useState<Donation[]>([]);
  const [healthRecords, setHealthRecords] = useState<HealthRecord[]>([]);
  const [profile, setProfile] = useState<Profile>({});
  const [loading, setLoading] = useState(true);
  const [showAddDonation, setShowAddDonation] = useState(false);
  const [showAddHealthRecord, setShowAddHealthRecord] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);

  const fetchData = async () => {
    if (!user) return;

    try {
      // Fetch donations
      const { data: donationsData, error: donationsError } = await supabase
        .from('donations')
        .select('*')
        .eq('user_id', user.id)
        .order('donation_date', { ascending: false });

      if (donationsError) throw donationsError;
      setDonations(donationsData || []);

      // Fetch health records
      const { data: healthData, error: healthError } = await supabase
        .from('health_records')
        .select('*')
        .eq('user_id', user.id)
        .order('recorded_date', { ascending: false });

      if (healthError) throw healthError;
      setHealthRecords(healthData || []);

      // Fetch profile
      const { data: profileData, error: profileError } = await supabase
        .from('profiles')
        .select('blood_type, full_name')
        .eq('id', user.id)
        .single();

      if (profileError && profileError.code !== 'PGRST116') throw profileError;
      setProfile(profileData || {});

    } catch (error) {
      console.error('Error fetching data:', error);
      toast.error('Failed to load health dashboard data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [user]);

  const lastDonation = donations[0];
  const latestHealthRecord = healthRecords[0];
  
  // Calculate next eligible donation date (56 days for whole blood)
  const getNextEligibleDate = () => {
    if (!lastDonation) return new Date();
    const lastDate = new Date(lastDonation.donation_date);
    return addDays(lastDate, 56);
  };

  const nextEligibleDate = getNextEligibleDate();
  const daysUntilEligible = differenceInDays(nextEligibleDate, new Date());
  const isEligible = daysUntilEligible <= 0;

  const getEligibilityStatus = () => {
    if (isEligible) {
      return { text: 'Eligible to Donate', color: 'bg-green-500', icon: CheckCircle };
    } else {
      return { text: `${daysUntilEligible} days until eligible`, color: 'bg-orange-500', icon: Clock };
    }
  };

  const eligibilityStatus = getEligibilityStatus();
  const StatusIcon = eligibilityStatus.icon;

  const getHealthStatus = (record: HealthRecord) => {
    if (!record) return { bp: 'N/A', hb: 'N/A' };
    
    const bp = record.systolic_bp && record.diastolic_bp 
      ? `${record.systolic_bp}/${record.diastolic_bp}` 
      : 'N/A';
    
    const hb = record.hemoglobin_level ? `${record.hemoglobin_level} g/dL` : 'N/A';
    
    return { bp, hb };
  };

  const healthStatus = getHealthStatus(latestHealthRecord);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-50 to-rose-100 p-4">
        <div className="max-w-6xl mx-auto">
          <div className="animate-pulse space-y-6">
            <div className="h-8 bg-gray-200 rounded w-1/3"></div>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="h-32 bg-gray-200 rounded-lg"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-rose-100 p-4">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Health & Wellness Dashboard
            </h1>
            <p className="text-gray-600 mt-1">
              Track your donation journey and health metrics
            </p>
          </div>
          <div className="flex gap-2">
            <Button 
              onClick={() => setShowAddDonation(true)}
              className="bg-red-600 hover:bg-red-700"
            >
              <Plus className="h-4 w-4 mr-2" />
              Add Donation
            </Button>
            <Button 
              onClick={() => setShowAddHealthRecord(true)}
              variant="outline"
            >
              <Plus className="h-4 w-4 mr-2" />
              Add Health Record
            </Button>
            {donations.length > 0 && (
              <Button 
                onClick={() => setShowShareModal(true)}
                variant="outline"
                className="bg-gradient-to-r from-red-50 to-rose-50 border-red-200 text-red-700 hover:from-red-100 hover:to-rose-100"
              >
                <Share2 className="h-4 w-4 mr-2" />
                Share Impact
              </Button>
            )}
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {/* Donation Eligibility */}
          <Card className="overflow-hidden">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <p className="text-sm font-medium text-gray-600">Donation Status</p>
                  <p className="text-lg font-bold text-gray-900">
                    {eligibilityStatus.text}
                  </p>
                </div>
                <div className={`p-3 rounded-full ${eligibilityStatus.color}`}>
                  <StatusIcon className="h-6 w-6 text-white" />
                </div>
              </div>
              {!isEligible && (
                <Progress 
                  value={((56 - daysUntilEligible) / 56) * 100} 
                  className="mt-3"
                />
              )}
            </CardContent>
          </Card>

          {/* Total Donations */}
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <p className="text-sm font-medium text-gray-600">Total Donations</p>
                  <p className="text-2xl font-bold text-gray-900">{donations.length}</p>
                </div>
                <div className="p-3 bg-red-100 rounded-full">
                  <Droplets className="h-6 w-6 text-red-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Blood Pressure */}
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <p className="text-sm font-medium text-gray-600">Blood Pressure</p>
                  <p className="text-xl font-bold text-gray-900">{healthStatus.bp}</p>
                </div>
                <div className="p-3 bg-blue-100 rounded-full">
                  <Activity className="h-6 w-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Hemoglobin */}
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <p className="text-sm font-medium text-gray-600">Hemoglobin Level</p>
                  <p className="text-xl font-bold text-gray-900">{healthStatus.hb}</p>
                </div>
                <div className="p-3 bg-green-100 rounded-full">
                  <Heart className="h-6 w-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Activity and Next Steps */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Recent Donations */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Droplets className="h-5 w-5 text-red-600" />
                Recent Donations
              </CardTitle>
            </CardHeader>
            <CardContent>
              {donations.length > 0 ? (
                <div className="space-y-4">
                  {donations.slice(0, 3).map((donation) => (
                    <div key={donation.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div>
                        <p className="font-medium text-gray-900">
                          {donation.donation_type.replace('_', ' ')}
                        </p>
                        <p className="text-sm text-gray-600">
                          {format(new Date(donation.donation_date), 'MMM dd, yyyy')}
                        </p>
                        {donation.donation_center && (
                          <p className="text-xs text-gray-500">{donation.donation_center}</p>
                        )}
                      </div>
                      <Badge variant="secondary">
                        {donation.blood_units} unit{donation.blood_units !== 1 ? 's' : ''}
                      </Badge>
                    </div>
                  ))}
                  {donations.length > 3 && (
                    <p className="text-sm text-gray-500 text-center">
                      And {donations.length - 3} more donations...
                    </p>
                  )}
                </div>
              ) : (
                <div className="text-center py-8 text-gray-500">
                  <Droplets className="h-12 w-12 mx-auto mb-3 opacity-50" />
                  <p>No donations recorded yet</p>
                  <Button 
                    onClick={() => setShowAddDonation(true)}
                    variant="outline" 
                    size="sm" 
                    className="mt-3"
                  >
                    Add Your First Donation
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Health Metrics */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5 text-blue-600" />
                Health Metrics
              </CardTitle>
            </CardHeader>
            <CardContent>
              {healthRecords.length > 0 ? (
                <div className="space-y-4">
                  {healthRecords.slice(0, 3).map((record) => (
                    <div key={record.id} className="p-3 bg-gray-50 rounded-lg">
                      <div className="flex justify-between items-start mb-2">
                        <p className="text-sm text-gray-600">
                          {format(new Date(record.recorded_date), 'MMM dd, yyyy')}
                        </p>
                      </div>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        {record.systolic_bp && record.diastolic_bp && (
                          <div>
                            <span className="text-gray-600">BP:</span>
                            <span className="ml-1 font-medium">
                              {record.systolic_bp}/{record.diastolic_bp}
                            </span>
                          </div>
                        )}
                        {record.hemoglobin_level && (
                          <div>
                            <span className="text-gray-600">Hb:</span>
                            <span className="ml-1 font-medium">
                              {record.hemoglobin_level} g/dL
                            </span>
                          </div>
                        )}
                        {record.pulse_rate && (
                          <div>
                            <span className="text-gray-600">Pulse:</span>
                            <span className="ml-1 font-medium">
                              {record.pulse_rate} bpm
                            </span>
                          </div>
                        )}
                        {record.weight && (
                          <div>
                            <span className="text-gray-600">Weight:</span>
                            <span className="ml-1 font-medium">
                              {record.weight} kg
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-gray-500">
                  <Activity className="h-12 w-12 mx-auto mb-3 opacity-50" />
                  <p>No health records yet</p>
                  <Button 
                    onClick={() => setShowAddHealthRecord(true)}
                    variant="outline" 
                    size="sm" 
                    className="mt-3"
                  >
                    Add Health Record
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Next Eligible Date Reminder */}
        {!isEligible && lastDonation && (
          <Card className="border-orange-200 bg-orange-50">
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-orange-100 rounded-full">
                  <Calendar className="h-5 w-5 text-orange-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-orange-900">Next Donation Reminder</h3>
                  <p className="text-orange-700">
                    You'll be eligible to donate again on{' '}
                    <span className="font-medium">
                      {format(nextEligibleDate, 'MMMM dd, yyyy')}
                    </span>
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Modals */}
      <AddDonationModal 
        open={showAddDonation}
        onOpenChange={setShowAddDonation}
        onSuccess={() => {
          fetchData();
          setShowAddDonation(false);
        }}
      />
      
      <AddHealthRecordModal
        open={showAddHealthRecord}
        onOpenChange={setShowAddHealthRecord}
        onSuccess={() => {
          fetchData();
          setShowAddHealthRecord(false);
        }}
      />

      {/* Social Share Modal */}
      <SocialShareModal
        open={showShareModal}
        onOpenChange={setShowShareModal}
        donorName={profile?.full_name || user?.email || 'Anonymous Donor'}
        totalDonations={donations.length}
      />
    </div>
  );
};
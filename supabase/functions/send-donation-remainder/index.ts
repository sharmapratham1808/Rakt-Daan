import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.7.1';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

interface UserWithDonation {
  id: string;
  email: string;
  full_name: string;
  last_donation_date: string;
}

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const supabaseClient = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '',
    );

    // Get users who are eligible for donation (56 days after last donation)
    const eligibilityDate = new Date();
    eligibilityDate.setDate(eligibilityDate.getDate() - 56);

    const { data: eligibleUsers, error } = await supabaseClient
      .from('profiles')
      .select(`
        id,
        email,
        full_name,
        donations!inner(donation_date)
      `)
      .not('email', 'is', null)
      .eq('is_donor', true);

    if (error) {
      console.error('Error fetching eligible users:', error);
      return new Response(JSON.stringify({ error: error.message }), {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // Process users to find those eligible for donation
    const usersToRemind: UserWithDonation[] = [];
    
    if (eligibleUsers) {
      for (const user of eligibleUsers) {
        // Get the user's latest donation
        const { data: latestDonation } = await supabaseClient
          .from('donations')
          .select('donation_date')
          .eq('user_id', user.id)
          .order('donation_date', { ascending: false })
          .limit(1)
          .single();

        if (latestDonation) {
          const lastDonationDate = new Date(latestDonation.donation_date);
          const daysSinceLastDonation = Math.floor((Date.now() - lastDonationDate.getTime()) / (1000 * 60 * 60 * 24));
          
          // Remind users who are eligible (56+ days) and haven't been reminded recently
          if (daysSinceLastDonation >= 56 && daysSinceLastDonation <= 60) {
            usersToRemind.push({
              id: user.id,
              email: user.email,
              full_name: user.full_name || 'Donor',
              last_donation_date: latestDonation.donation_date,
            });
          }
        }
      }
    }

    // In a real implementation, you would integrate with an email service like Resend
    // For now, we'll just log the users who should receive reminders
    console.log(`Found ${usersToRemind.length} users eligible for donation reminders:`, 
                usersToRemind.map(u => ({ email: u.email, name: u.full_name })));

    // Simulate sending reminders (in production, integrate with email service)
    const reminderResults = usersToRemind.map(user => ({
      user_id: user.id,
      email: user.email,
      status: 'simulated_sent', // Would be 'sent' in production
      reminder_type: 'donation_eligibility',
      last_donation_date: user.last_donation_date,
    }));

    return new Response(
      JSON.stringify({
        success: true,
        reminders_sent: reminderResults.length,
        users_reminded: reminderResults,
        message: `Successfully processed ${reminderResults.length} donation eligibility reminders`,
      }),
      {
        status: 200,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );

  } catch (error) {
    console.error('Error in send-donation-reminder function:', error);
    return new Response(
      JSON.stringify({ 
        error: 'Internal server error',
        details: error.message 
      }),
      {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  }
});
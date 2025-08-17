import { createClient } from '@supabase/supabase-js';

// Initialize Supabase client for accessing secrets
const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON_KEY
);

// Configuration interface
export interface YellowConfig {
  apiKey: string;
  channelId: string;
  evmRpcUrl: string;
  nftContractAddress: string;
}

// Get configuration from Supabase secrets (for server-side) or localStorage (for client-side)
export const getYellowConfig = async (): Promise<YellowConfig | null> => {
  try {
    // Try to get from localStorage first (client-side storage)
    const storedConfig = localStorage.getItem('yellow_config');
    if (storedConfig) {
      return JSON.parse(storedConfig);
    }
    
    // If not in localStorage, user needs to set it up
    return null;
  } catch (error) {
    console.error('Error getting Yellow config:', error);
    return null;
  }
};

// Save configuration to localStorage
export const saveYellowConfig = (config: YellowConfig): void => {
  try {
    localStorage.setItem('yellow_config', JSON.stringify(config));
  } catch (error) {
    console.error('Error saving Yellow config:', error);
  }
};

// Clear configuration
export const clearYellowConfig = (): void => {
  try {
    localStorage.removeItem('yellow_config');
  } catch (error) {
    console.error('Error clearing Yellow config:', error);
  }
};

// Default configuration template
export const defaultConfig: Partial<YellowConfig> = {
  evmRpcUrl: 'https://mainnet.infura.io/v3/YOUR_PROJECT_ID',
  // Other defaults can be set here
};

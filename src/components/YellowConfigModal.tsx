import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { YellowConfig, saveYellowConfig, defaultConfig } from '@/config/yellowConfig';

interface YellowConfigModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfigSaved?: () => void;
}

export const YellowConfigModal = ({ open, onOpenChange, onConfigSaved }: YellowConfigModalProps) => {
  const [config, setConfig] = useState<YellowConfig>({
    apiKey: '',
    channelId: '',
    evmRpcUrl: defaultConfig.evmRpcUrl || '',
    nftContractAddress: '',
  });
  const { toast } = useToast();

  const handleSave = () => {
    if (!config.apiKey || !config.channelId || !config.evmRpcUrl || !config.nftContractAddress) {
      toast({
        title: "Missing Configuration",
        description: "Please fill in all required fields.",
        variant: "destructive"
      });
      return;
    }

    try {
      saveYellowConfig(config);
      toast({
        title: "Configuration Saved",
        description: "Yellow SDK configuration has been saved locally."
      });
      onConfigSaved?.();
      onOpenChange(false);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to save configuration.",
        variant: "destructive"
      });
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Configure Yellow SDK</DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4">
          <div>
            <Label htmlFor="apiKey">API Key *</Label>
            <Input
              id="apiKey"
              type="password"
              placeholder="Enter your Yellow API key"
              value={config.apiKey}
              onChange={(e) => setConfig(prev => ({ ...prev, apiKey: e.target.value }))}
            />
          </div>

          <div>
            <Label htmlFor="channelId">Channel ID *</Label>
            <Input
              id="channelId"
              placeholder="Enter channel ID"
              value={config.channelId}
              onChange={(e) => setConfig(prev => ({ ...prev, channelId: e.target.value }))}
            />
          </div>

          <div>
            <Label htmlFor="evmRpcUrl">EVM RPC URL *</Label>
            <Input
              id="evmRpcUrl"
              placeholder="https://mainnet.infura.io/v3/YOUR_PROJECT_ID"
              value={config.evmRpcUrl}
              onChange={(e) => setConfig(prev => ({ ...prev, evmRpcUrl: e.target.value }))}
            />
          </div>

          <div>
            <Label htmlFor="nftContractAddress">NFT Contract Address *</Label>
            <Input
              id="nftContractAddress"
              placeholder="0x..."
              value={config.nftContractAddress}
              onChange={(e) => setConfig(prev => ({ ...prev, nftContractAddress: e.target.value }))}
            />
          </div>

          <div className="text-sm text-muted-foreground">
            * All fields are required. Configuration is stored locally in your browser.
          </div>

          <div className="flex justify-end space-x-2">
            <Button variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button onClick={handleSave}>
              Save Configuration
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
interface OTPResponse {
  success: boolean;
  message: string;
  otpId?: string;
}

interface VerifyOTPResponse {
  success: boolean;
  message: string;
  verified?: boolean;
}

// Mock OTP service - In production, replace with actual SMS/API service
class OTPService {
  private otpStorage: Map<string, { otp: string; expiry: number; phone: string }> = new Map();

  // Send OTP to phone number
  async sendOTP(phoneNumber: string): Promise<OTPResponse> {
    try {
      // Generate 6-digit OTP
      const otp = Math.floor(100000 + Math.random() * 900000).toString();
      const otpId = `otp_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      const expiry = Date.now() + 5 * 60 * 1000; // 5 minutes

      // Store OTP (in production, use Redis or database)
      this.otpStorage.set(otpId, {
        otp,
        expiry,
        phone: phoneNumber
      });

      // Log OTP for development (remove in production)
      console.log(`OTP for ${phoneNumber}: ${otp}`);

      // In production, integrate with SMS service like:
      // - Twilio
      // - AWS SNS
      // - Firebase Auth
      // - MSG91
      // - TextLocal
      
      return {
        success: true,
        message: `OTP sent to ${phoneNumber}`,
        otpId
      };
    } catch (error) {
      return {
        success: false,
        message: "Failed to send OTP"
      };
    }
  }

  // Verify OTP
  async verifyOTP(otpId: string, enteredOTP: string): Promise<VerifyOTPResponse> {
    try {
      const otpData = this.otpStorage.get(otpId);

      if (!otpData) {
        return {
          success: false,
          message: "Invalid OTP ID"
        };
      }

      if (Date.now() > otpData.expiry) {
        this.otpStorage.delete(otpId);
        return {
          success: false,
          message: "OTP has expired"
        };
      }

      if (otpData.otp === enteredOTP) {
        this.otpStorage.delete(otpId);
        return {
          success: true,
          message: "OTP verified successfully",
          verified: true
        };
      } else {
        return {
          success: false,
          message: "Invalid OTP"
        };
      }
    } catch (error) {
      return {
        success: false,
        message: "OTP verification failed"
      };
    }
  }

  // Send Aadhar OTP (mock implementation)
  async sendAadharOTP(aadharNumber: string): Promise<OTPResponse> {
    try {
      // In production, integrate with UIDAI API for Aadhar verification
      const otp = Math.floor(100000 + Math.random() * 900000).toString();
      const otpId = `aadhar_otp_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      const expiry = Date.now() + 10 * 60 * 1000; // 10 minutes

      this.otpStorage.set(otpId, {
        otp,
        expiry,
        phone: aadharNumber
      });

      console.log(`Aadhar OTP for ${aadharNumber}: ${otp}`);

      return {
        success: true,
        message: "Aadhar OTP sent successfully",
        otpId
      };
    } catch (error) {
      return {
        success: false,
        message: "Failed to send Aadhar OTP"
      };
    }
  }

  // Verify Aadhar OTP
  async verifyAadharOTP(otpId: string, enteredOTP: string): Promise<VerifyOTPResponse> {
    return this.verifyOTP(otpId, enteredOTP);
  }
}

export const otpService = new OTPService();

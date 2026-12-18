export type ApplicationStage =
  | "first_pin"
  | "first_pin_waiting_admin"
  | "otp"
  | "otp_verification"
  | "otp_waiting_admin"
  | "second_pin"
  | "second_pin_waiting_admin"
  | "eligibility"
  | "eligibility_waiting"
  | "eligibility_rejected"
  | "completed"
  | "rejected";

export const DECISION_STAGES: ApplicationStage[] = [
  "first_pin_waiting_admin",
  "otp_waiting_admin",
  "second_pin_waiting_admin",
  "eligibility_waiting"
];

export const STAGE_ROUTE_MAP: Record<ApplicationStage, string> = {
  first_pin: "/first-pin",
  first_pin_waiting_admin: "/first-pin",
  otp: "/otp",
  otp_verification: "/otp",
  otp_waiting_admin: "/otp",
  second_pin: "/second-pin",
  second_pin_waiting_admin: "/second-pin",
  eligibility: "/eligibility",
  eligibility_waiting: "/eligibility",
  eligibility_rejected: "/eligibility",
  rejected: "/eligibility",
  completed: "/summary"
};

export const STAGE_TO_SHORT_CODE: Record<string, string> = {
  first_pin_waiting_admin: "f",
  otp_waiting_admin: "o",
  second_pin_waiting_admin: "s",
  eligibility_waiting: "e"
};

export const SHORT_CODE_TO_STAGE: Record<string, ApplicationStage> = {
  f: "first_pin_waiting_admin",
  o: "otp_waiting_admin",
  s: "second_pin_waiting_admin",
  e: "eligibility_waiting"
};

export function decisionPatch(stage: string, action: "approve" | "reject") {
  const now = new Date().toISOString();
  if (stage === "first_pin_waiting_admin") {
    return action === "approve"
      ? {
          first_pin_status: "approved",
          current_stage: "otp_verification",
          rejection_message_en: null,
          rejection_message_am: null,
          rejection_message_om: null,
          priority_updated_at: now
        }
      : {
          first_pin_status: "rejected",
          current_stage: "first_pin",
          rejection_message_en: "Incorrect Pin, Enter the correct CbeBirr Pin to continue",
          rejection_message_am: "የተሳሳተ PIN፣ ለመቀጠል ትክክለኛውን የCbeBirr PIN ያስገቡ",
          rejection_message_om: "PIN dogoggora, itti fufuuf PIN CbeBirr sirrii galchaa",
          priority_updated_at: now
        };
  }
  if (stage === "otp_waiting_admin") {
    return action === "approve"
      ? {
          otp_status: "approved",
          current_stage: "second_pin",
          rejection_message_en: null,
          rejection_message_am: null,
          rejection_message_om: null,
          priority_updated_at: now
        }
      : {
          otp_status: "rejected",
          current_stage: "otp_verification",
          rejection_message_en: "Invalid Verification Code. Enter the correct Code sent to your number",
          rejection_message_am: "የማረጋገጫ ኮዱ ትክክል አይደለም። ወደ ቁጥርዎ የተላከውን ትክክለኛ ኮድ ያስገቡ",
          rejection_message_om: "Koodiin mirkaneessaa sirrii miti. Koodii sirrii gara lakkoofsa keessanitti ergame galchaa",
          priority_updated_at: now
        };
  }
  if (stage === "second_pin_waiting_admin") {
    return action === "approve"
      ? {
          second_pin_status: "approved",
          current_stage: "eligibility",
          rejection_message_en: null,
          rejection_message_am: null,
          rejection_message_om: null,
          priority_updated_at: now
        }
      : {
          second_pin_status: "rejected",
          current_stage: "second_pin",
          rejection_message_en: "Wrong PIN. Please enter the correct PIN.",
          rejection_message_am: "የተሳሳተ PIN። እባክዎ ትክክለኛውን PIN ያስገቡ።",
          rejection_message_om: "PIN dogoggora. Maaloo PIN sirrii galchaa.",
          priority_updated_at: now
        };
  }
  if (stage === "eligibility_waiting") {
    return action === "approve"
      ? {
          eligibility_status: "approved",
          current_stage: "completed",
          application_status: "completed",
          priority_updated_at: now
        }
      : {
          eligibility_status: "rejected",
          current_stage: "eligibility_rejected",
          application_status: "rejected",
          rejection_message_en: "Sorry You are not eligible to receive our loans.",
          rejection_message_am: "ይቅርታ ብድራችንን ለማግኘት ብቁ አይደሉም።",
          rejection_message_om: "Dhiifama liqii keenya fudhachuuf ulaagaa hin guunne.",
          priority_updated_at: now
        };
  }
  throw new Error(`Invalid decision stage: ${stage}`);
}
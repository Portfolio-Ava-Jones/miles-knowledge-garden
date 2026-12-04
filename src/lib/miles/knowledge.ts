export const categories = [
  "Employee Policies",
  "Benefits",
  "Standard Operating Procedures",
  "Volunteer Management",
  "Community Programs",
  "Safety and Incident Reporting",
  "Finance and Reimbursement",
  "Training and Onboarding",
] as const;
export type KnowledgeDocument = {
  id: string;
  title: string;
  category: (typeof categories)[number];
  owner: string;
  version: string;
  effectiveDate: string;
  updatedAt: string;
  status: "Approved";
  synthetic: true;
  summary: string;
  content: string;
};
const entries: Array<[string, string, (typeof categories)[number], string, string, string]> = [
  [
    "pto",
    "Paid time off & leave policy",
    "Employee Policies",
    "People & Culture",
    "Request time away with a clear, consistent approval process.",
    `Purpose\nThis policy applies to regular employees of Meridian Community Foundation. It is synthetic demonstration content, not advice for any real employer. Full-time employees receive 20 paid time off days per calendar year, accrued monthly. Part-time accrual is prorated to contracted hours. Volunteers do not accrue employee paid leave.\n\nRequesting leave\nSubmit a request in the staff leave portal at least 10 business days before planned leave. Include the dates, a handover note and the colleague covering urgent work. The direct manager reviews staffing and responds within 3 business days. Do not consider a request approved until written approval is recorded. For unexpected illness, notify your manager before your shift when possible; the advance notice requirement does not apply.\n\nBalances and escalation\nUp to 5 unused days may carry into the following year and must be used by March 31. Contact People & Culture for a balance discrepancy or exceptional circumstances. Never submit sensitive medical details in the knowledge assistant. Separate statutory or protected leave should be discussed privately with People & Culture.`,
  ],
  [
    "onboarding",
    "Volunteer onboarding guide",
    "Volunteer Management",
    "Volunteer Services",
    "A safe, welcoming path from application to first shift.",
    `Scope\nAll volunteers must complete onboarding before independent service. The Volunteer Services coordinator owns the process and maintains a completion record.\n\nBefore the first shift\nComplete an application and attend a coordinator interview. Sign the code of conduct, confidentiality agreement and role description. Roles involving unsupervised contact with children or vulnerable adults require a completed background check before placement. The coordinator verifies the result; volunteers may not self-certify clearance.\n\nOrientation\nAttend a 2-hour orientation covering safeguarding, incident reporting, accessibility and program boundaries. Complete the safeguarding training and review the emergency procedures. A program supervisor then provides a site tour, confirms the emergency exits and assigns a trained buddy. The first two shifts are supervised.\n\nApproval and records\nThe coordinator confirms all required steps before marking the volunteer active. Incomplete applicants remain pending and cannot work independently. Volunteers should contact Volunteer Services if a step is inaccessible or delayed. Background check details must stay in the restricted volunteer system, not in chat. Refresh safeguarding training annually and notify the coordinator when your role changes.`,
  ],
  [
    "incident",
    "Workplace incident reporting",
    "Safety and Incident Reporting",
    "Operations & Safety",
    "Report incidents promptly and protect confidential information.",
    `Immediate response\nIf anyone is in immediate danger, call the local emergency number first. Move to a safe location when possible and alert the site supervisor. Do not place yourself at risk to investigate. Provide first aid only within your training.\n\nReporting\nReport injuries, harassment, near misses and safeguarding concerns to the Operations & Safety lead as soon as safe and within 24 hours. Complete the secure incident form with the time, location, factual observations and immediate actions taken. Avoid assumptions or unnecessary personal details. Do not enter identifying incident information into MILES.\n\nEscalation\nIf the concern involves your supervisor, report directly to People & Culture or the Executive Director. Safeguarding concerns must be escalated immediately to the safeguarding lead; do not wait for the general reporting deadline. Retaliation for good-faith reporting is prohibited.\n\nFollow-up\nOperations acknowledges a report within 1 business day and assigns an authorized reviewer. Records remain restricted to people with a legitimate need to know. The reviewer determines follow-up and communicates appropriate updates. A near miss follows the same reporting process even when no injury occurred.`,
  ],
  [
    "expenses",
    "Expense reimbursement policy",
    "Finance and Reimbursement",
    "Finance",
    "Eligible expenses, required receipts and approval timelines.",
    `Eligible expenses\nMeridian reimburses reasonable, pre-approved business travel, program supplies and authorized training. Personal purchases, alcohol, fines and unapproved upgrades are not reimbursable. Employees and active volunteers may submit eligible claims; volunteers require their coordinator's prior written approval.\n\nLimits and evidence\nMeals during approved business travel are reimbursed at actual cost up to $35 per person per day. Itemized receipts and a documented business purpose are required. Mileage is reimbursed at the rate in the current Finance mileage schedule; this document intentionally does not state a numeric mileage rate. Seek written approval before spending more than $250 on a single purchase.\n\nSubmitting a claim\nSubmit the expense form and receipts to Finance within 30 calendar days of the expense. Your manager or volunteer coordinator approves the business purpose, and Finance checks compliance. Approved claims are paid within 10 business days of final approval. Missing receipts require a signed exception approved by Finance, not automatic payment.\n\nExceptions\nNo one may approve their own claim. Submit disputed or unusual expenses to the Finance lead. A grant's stricter spending conditions take precedence and should be reviewed before purchase.`,
  ],
  [
    "housing",
    "Emergency housing assistance protocol",
    "Community Programs",
    "Community Programs",
    "A compassionate, safety-first referral process.",
    `First contact\nListen respectfully and ask whether the community member is currently safe. In an immediate emergency, contact emergency services. Do not promise housing, money, a bed or priority placement. Meridian provides referrals and case coordination, not a guaranteed emergency shelter service.\n\nReferral process\nWith consent, connect the person to the Community Programs duty coordinator during service hours, Monday through Friday, 9:00 am–5:00 pm. The coordinator checks available local referral pathways and explains eligibility directly. Outside these hours, direct the person to the local 211 information service where available. If 211 is unavailable, use the verified local resource directory; do not invent a contact number.\n\nPrivacy and documentation\nCollect only the minimum information needed for the referral and store it in the restricted case system. Do not record case details in MILES. Explain what information is shared and obtain consent unless immediate safety obligations require escalation.\n\nFollow-up\nThe coordinator offers a follow-up within 2 business days when contact permission exists. Availability changes frequently, so every placement must be confirmed by the receiving provider. Escalate safeguarding concerns immediately using the incident reporting policy.`,
  ],
  [
    "benefits",
    "Employee benefits handbook",
    "Benefits",
    "People & Culture",
    "Eligibility and enrollment for employee benefits.",
    `Eligibility\nRegular employees contracted for at least 24 hours per week are eligible for the demonstration benefits program from the first day of the month following 30 calendar days of employment. Volunteers and contractors are not eligible for employee benefits.\n\nEnrollment\nPeople & Culture sends an enrollment invitation through the secure benefits portal. Complete enrollment within 30 days of becoming eligible. The program includes health coverage, an employee assistance service and professional development support. Coverage terms and dependent eligibility must be confirmed in the plan documents; this handbook does not specify premiums or medical coverage amounts.\n\nChanges\nReport a qualifying life event privately to People & Culture within 30 days. Do not include medical, dependent or identification details in MILES. Annual enrollment dates are announced each year and are not fixed by this document.\n\nSupport\nFor a missing invitation or eligibility question, contact People & Culture. The benefits provider's current plan documents govern coverage disputes. Paid time off is described separately in the paid time off policy. This handbook cannot authorize an exception or guarantee a particular insurance claim.`,
  ],
  [
    "safeguarding",
    "Safeguarding & duty of care",
    "Safety and Incident Reporting",
    "Safeguarding Lead",
    "Protecting children and vulnerable community members.",
    `Responsibilities\nEvery employee and volunteer must maintain professional boundaries and protect children and vulnerable adults. Complete safeguarding training before direct service and refresh it annually. Unsupervised roles require cleared background checks under the volunteer onboarding process.\n\nRecognizing a concern\nRespond to disclosures calmly, listen without leading questions and do not promise secrecy. Record factual observations only in the secure incident system. Do not investigate independently or contact an alleged offender. Never share identifying information in MILES.\n\nImmediate action\nIf someone faces immediate danger, call emergency services. Notify the safeguarding lead immediately once safe, even when details are incomplete. If the lead is implicated or unavailable, contact the Executive Director. The lead assesses reporting obligations with appropriate authorities; staff must not substitute this demonstration policy for applicable law.\n\nBoundaries and follow-up\nUse approved organizational communication channels, avoid private one-to-one arrangements and follow site supervision rules. The safeguarding lead restricts access to reports and coordinates follow-up. Good-faith reports are protected from retaliation. Ordinary workplace incidents still follow the incident reporting policy; safeguarding concerns receive immediate escalation.`,
  ],
  [
    "purchasing",
    "Purchasing & vendor approvals",
    "Standard Operating Procedures",
    "Operations",
    "Responsible purchasing from request to approval.",
    `Before purchasing\nConfirm a budget line, business purpose and any grant restrictions. Purchases above $250 require prior written approval from the budget owner. For purchases above $1,000, obtain two comparable written quotes unless Finance documents an exception. These thresholds include expected taxes and delivery costs.\n\nVendors\nOperations verifies vendor contact details and Finance confirms payment instructions using an independently verified channel. Do not accept banking changes solely by email. Declare any conflict of interest before vendor selection. A person with a conflict must not approve the purchase.\n\nOrders and delivery\nUse an approved purchase order where applicable. Retain the approval, quotes and delivery record in the purchasing system. Confirm goods or services were received before sending an invoice for payment. Split purchases to evade approval thresholds are prohibited.\n\nPersonal payment\nPre-approved personal purchases follow the expense reimbursement policy, including itemized receipts and the 30-day submission deadline. Reimbursement is not a substitute for prior purchasing approval. Escalate urgent exceptions to Finance before committing funds; MILES cannot approve spending or provide payment account details.`,
  ],
  [
    "training",
    "Staff orientation checklist",
    "Training and Onboarding",
    "People & Culture",
    "The essentials for a confident first month.",
    `Before arrival\nPeople & Culture confirms the role, manager and start date. IT prepares an individual account and approved device. Do not share passwords or send identity documents through MILES.\n\nFirst day\nThe manager welcomes the employee, explains the role and identifies the leave and expense systems. Review the code of conduct, incident reporting, data handling and emergency procedures. Operations provides a site tour and confirms accessible evacuation arrangements.\n\nFirst week\nComplete security awareness and safeguarding training before direct community service. Read the paid time off, expense and confidentiality policies. Meet the program coordinator and review referral boundaries. The manager assigns a buddy and records completion of the checklist.\n\nFirst month\nHold a check-in at 30 calendar days to review role expectations, training gaps and support needs. Benefits enrollment follows the separate eligibility rules, not the orientation date. Employees with incomplete required training must not perform restricted tasks independently. The manager and People & Culture agree on a completion plan. Store employment records in the restricted HR system; this checklist contains no real employee records.`,
  ],
  [
    "privacy",
    "Confidentiality & data handling",
    "Employee Policies",
    "Operations & Safety",
    "Minimum necessary access to organizational information.",
    `Data principles\nCollect only what is necessary for an approved purpose. Access community member and personnel records only when your role requires it. Use authorized systems with individual accounts and never shared credentials. Synthetic library content may be discussed in MILES; real employee or community member information must not be entered.\n\nSharing\nVerify the recipient and business need before sharing records. Use approved secure channels and obtain consent where required. Do not copy restricted records to personal email, removable drives or public AI services. Refer requests from external parties to Operations rather than disclosing records independently.\n\nRetention\nFollow the current records retention schedule in the restricted records system. This document does not specify a universal retention period. Request Operations guidance when a category is missing. Suspend deletion when an authorized legal hold applies.\n\nIncidents\nReport suspected loss, unauthorized disclosure or account compromise immediately to Operations & Safety. If there is an immediate safety risk, follow emergency procedures first. Do not post details in shared chat. Operations coordinates containment and any notifications with authorized advisers. This demonstration document is not a certification of regulatory compliance.`,
  ],
  [
    "programs",
    "Community program referral guide",
    "Community Programs",
    "Community Programs",
    "Consistent referrals with informed consent.",
    `Available pathways\nMeridian coordinates food access, housing referrals and community learning referrals. Program participation depends on provider criteria and current capacity. Staff must not guarantee eligibility, placement or a benefit amount.\n\nAssessment\nAsk about the requested support and accessibility needs respectfully. Explain the limits of Meridian's service. Obtain consent before sending the minimum necessary information to a partner. Never ask for sensitive case information in MILES. Use the restricted case system for records.\n\nReferral\nCheck the verified resource directory and confirm the receiving provider is accepting referrals. The Community Programs coordinator manages referrals Monday through Friday, 9:00 am–5:00 pm. For urgent housing needs, use the emergency housing assistance protocol rather than the routine queue. Immediate safety concerns go to emergency services.\n\nFollow-up\nOffer follow-up within 2 business days if the person consents to contact. Record the referral outcome in the case system without duplicating unnecessary information. If the provider cannot help, ask the coordinator to identify another verified pathway. Escalate safeguarding concerns immediately, and do not invent provider names, contact details or eligibility requirements.`,
  ],
  [
    "volunteer-conduct",
    "Volunteer code of conduct",
    "Volunteer Management",
    "Volunteer Services",
    "Shared expectations for respectful, reliable service.",
    `Our expectations\nTreat colleagues and community members with dignity. Respect accessibility needs, confidentiality and cultural differences. Harassment, discrimination and retaliation are prohibited. Volunteers represent Meridian only within their assigned role and must not promise services, approve expenses or speak to the media on its behalf.\n\nAttendance\nConfirm your assigned shift with the coordinator. Notify Volunteer Services as soon as possible if you cannot attend. Never arrange an unapproved replacement for a role that requires training or background clearance. Sign in and out using the approved attendance system.\n\nBoundaries\nUse organizational channels for service communication and follow safeguarding supervision rules. Do not accept significant personal gifts or engage in private arrangements with community members. Ask the coordinator about a potential conflict before continuing.\n\nConcerns and support\nReport incidents according to the incident reporting policy and escalate safeguarding concerns immediately. The coordinator may pause an assignment while reviewing a concern, with fair opportunity for the volunteer to respond. Complete onboarding before independent service and renew annual safeguarding training. This code is synthetic demonstration content and contains no real volunteer records.`,
  ],
];
export const documents: KnowledgeDocument[] = entries.map(
  ([id, title, category, owner, summary, content]) => ({
    id,
    title,
    category,
    owner,
    summary,
    content,
    version: "1.0",
    effectiveDate: "2026-01-01",
    updatedAt: "2026-11-20",
    status: "Approved",
    synthetic: true,
  }),
);
export function searchDocuments<T extends {title:string;summary:string;content:string;category:string}>(query: string, category = "All categories", corpus: T[] = documents as unknown as T[]) {
  const term = query.trim().toLowerCase();
  return corpus.filter(
    (d) =>
      (category === "All categories" || d.category === category) &&
      `${d.title} ${d.summary} ${d.content} ${d.category}`.toLowerCase().includes(term),
  );
}

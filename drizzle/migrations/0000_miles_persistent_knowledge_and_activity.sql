CREATE TYPE public.app_role AS ENUM ('admin','user');
CREATE TABLE public.profiles (user_id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE, display_name text NOT NULL DEFAULT '', avatar_url text NOT NULL DEFAULT '', preferences jsonb NOT NULL DEFAULT '{}', updated_at timestamptz NOT NULL DEFAULT now());
GRANT SELECT, UPDATE ON public.profiles TO authenticated; GRANT ALL ON public.profiles TO service_role;
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
CREATE POLICY profiles_read ON public.profiles FOR SELECT TO authenticated USING (user_id=auth.uid());
CREATE POLICY profiles_update ON public.profiles FOR UPDATE TO authenticated USING (user_id=auth.uid()) WITH CHECK (user_id=auth.uid());
CREATE TABLE public.user_roles (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE, role public.app_role NOT NULL DEFAULT 'user', UNIQUE(user_id,role));
GRANT SELECT ON public.user_roles TO authenticated; GRANT ALL ON public.user_roles TO service_role;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;
CREATE POLICY roles_read ON public.user_roles FOR SELECT TO authenticated USING(user_id=auth.uid());
CREATE FUNCTION public.has_role(_user_id uuid,_role public.app_role) RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path=public AS $$ SELECT EXISTS(SELECT 1 FROM public.user_roles WHERE user_id=_user_id AND role=_role) $$;
REVOKE EXECUTE ON FUNCTION public.has_role(uuid,public.app_role) FROM PUBLIC,anon; GRANT EXECUTE ON FUNCTION public.has_role(uuid,public.app_role) TO authenticated,service_role;
CREATE FUNCTION public.create_miles_profile() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$ BEGIN INSERT INTO public.profiles(user_id,display_name) VALUES(NEW.id,left(coalesce(NEW.raw_user_meta_data->>'display_name',NEW.raw_user_meta_data->>'full_name',''),100)); INSERT INTO public.user_roles(user_id,role) VALUES(NEW.id,'user'); RETURN NEW; END $$;
CREATE TRIGGER miles_profile_signup AFTER INSERT ON auth.users FOR EACH ROW EXECUTE FUNCTION public.create_miles_profile();
CREATE TABLE public.knowledge_documents (id text PRIMARY KEY DEFAULT gen_random_uuid()::text,title text NOT NULL,category text NOT NULL,owner text NOT NULL,version text NOT NULL DEFAULT '1.0',effective_date date NOT NULL DEFAULT CURRENT_DATE,updated_at timestamptz NOT NULL DEFAULT now(),status text NOT NULL DEFAULT 'Draft' CHECK(status IN ('Draft','Approved','Archived')),synthetic boolean NOT NULL DEFAULT true,summary text NOT NULL DEFAULT '',content text NOT NULL,processing_status text NOT NULL DEFAULT 'Not indexed',indexed_version text,created_by uuid);
GRANT SELECT ON public.knowledge_documents TO anon; GRANT SELECT,INSERT,UPDATE,DELETE ON public.knowledge_documents TO authenticated; GRANT ALL ON public.knowledge_documents TO service_role;
ALTER TABLE public.knowledge_documents ENABLE ROW LEVEL SECURITY;
CREATE POLICY approved_synthetic_read ON public.knowledge_documents FOR SELECT TO anon,authenticated USING(status='Approved' AND synthetic=true);
CREATE POLICY administrator_documents ON public.knowledge_documents FOR ALL TO authenticated USING(public.has_role(auth.uid(),'admin')) WITH CHECK(public.has_role(auth.uid(),'admin'));
CREATE TABLE public.knowledge_chunks (id uuid PRIMARY KEY DEFAULT gen_random_uuid(),document_id text NOT NULL REFERENCES public.knowledge_documents(id) ON DELETE CASCADE,ordinal integer NOT NULL,content text NOT NULL,embedding double precision[] NOT NULL,version text NOT NULL,UNIQUE(document_id,ordinal));
GRANT SELECT,INSERT,UPDATE,DELETE ON public.knowledge_chunks TO authenticated; GRANT ALL ON public.knowledge_chunks TO service_role;
ALTER TABLE public.knowledge_chunks ENABLE ROW LEVEL SECURITY;
CREATE POLICY approved_chunks ON public.knowledge_chunks FOR SELECT TO authenticated USING(EXISTS(SELECT 1 FROM public.knowledge_documents d WHERE d.id=document_id AND d.status='Approved' AND d.indexed_version=d.version AND d.processing_status='Indexed'));
CREATE POLICY admin_chunks ON public.knowledge_chunks FOR ALL TO authenticated USING(public.has_role(auth.uid(),'admin')) WITH CHECK(public.has_role(auth.uid(),'admin'));
CREATE TABLE public.threads (id uuid PRIMARY KEY DEFAULT gen_random_uuid(),user_id uuid NOT NULL REFERENCES public.profiles(user_id) ON DELETE CASCADE,title text NOT NULL DEFAULT 'New conversation',created_at timestamptz NOT NULL DEFAULT now(),updated_at timestamptz NOT NULL DEFAULT now());
GRANT SELECT,INSERT,UPDATE,DELETE ON public.threads TO authenticated; GRANT ALL ON public.threads TO service_role;
ALTER TABLE public.threads ENABLE ROW LEVEL SECURITY;
CREATE POLICY owned_threads ON public.threads FOR ALL TO authenticated USING(user_id=auth.uid()) WITH CHECK(user_id=auth.uid());
CREATE INDEX threads_owner ON public.threads(user_id,updated_at DESC);
CREATE TABLE public.messages (id uuid PRIMARY KEY DEFAULT gen_random_uuid(),thread_id uuid NOT NULL REFERENCES public.threads(id) ON DELETE CASCADE,user_id uuid NOT NULL REFERENCES public.profiles(user_id) ON DELETE CASCADE,role text NOT NULL CHECK(role IN ('user','assistant')),parts jsonb NOT NULL DEFAULT '[]',sources jsonb NOT NULL DEFAULT '[]',latency_ms integer,unsupported boolean NOT NULL DEFAULT false,citations_valid boolean,created_at timestamptz NOT NULL DEFAULT now());
GRANT SELECT ON public.messages TO authenticated; GRANT ALL ON public.messages TO service_role;
ALTER TABLE public.messages ENABLE ROW LEVEL SECURITY;
CREATE POLICY own_messages ON public.messages FOR SELECT TO authenticated USING(user_id=auth.uid() AND EXISTS(SELECT 1 FROM public.threads t WHERE t.id=thread_id AND t.user_id=auth.uid()));
CREATE INDEX messages_thread ON public.messages(thread_id,created_at);
CREATE TABLE public.feedback (id uuid PRIMARY KEY DEFAULT gen_random_uuid(),user_id uuid NOT NULL REFERENCES public.profiles(user_id) ON DELETE CASCADE,message_id uuid NOT NULL REFERENCES public.messages(id) ON DELETE CASCADE,helpful boolean NOT NULL,created_at timestamptz NOT NULL DEFAULT now(),UNIQUE(user_id,message_id));
GRANT SELECT,INSERT,UPDATE,DELETE ON public.feedback TO authenticated; GRANT ALL ON public.feedback TO service_role;
ALTER TABLE public.feedback ENABLE ROW LEVEL SECURITY;
CREATE POLICY owned_feedback ON public.feedback FOR ALL TO authenticated USING(user_id=auth.uid()) WITH CHECK(user_id=auth.uid() AND EXISTS(SELECT 1 FROM public.messages m WHERE m.id=message_id AND m.user_id=auth.uid() AND m.role='assistant'));
CREATE TABLE public.ai_requests (id uuid PRIMARY KEY DEFAULT gen_random_uuid(),user_id uuid NOT NULL REFERENCES public.profiles(user_id) ON DELETE CASCADE,thread_id uuid REFERENCES public.threads(id) ON DELETE SET NULL,question text NOT NULL,request_key uuid NOT NULL UNIQUE,status text NOT NULL DEFAULT 'running',retrieved_sources jsonb NOT NULL DEFAULT '[]',latency_ms integer,error_code text,created_at timestamptz NOT NULL DEFAULT now());
GRANT SELECT ON public.ai_requests TO authenticated; GRANT ALL ON public.ai_requests TO service_role;
ALTER TABLE public.ai_requests ENABLE ROW LEVEL SECURITY;
CREATE POLICY own_requests ON public.ai_requests FOR SELECT TO authenticated USING(user_id=auth.uid());
CREATE INDEX requests_owner_time ON public.ai_requests(user_id,created_at DESC);
CREATE TABLE public.evaluation_results (id uuid PRIMARY KEY DEFAULT gen_random_uuid(),case_id text NOT NULL,user_id uuid NOT NULL REFERENCES public.profiles(user_id) ON DELETE CASCADE,question text NOT NULL,answer text NOT NULL DEFAULT '',expected_sources text[] NOT NULL DEFAULT '{}',retrieved_sources text[] NOT NULL DEFAULT '{}',source_recall boolean NOT NULL DEFAULT false,citations_valid boolean NOT NULL DEFAULT false,unsupported_handled boolean NOT NULL DEFAULT false,latency_ms integer,status text NOT NULL DEFAULT 'running',human_review text NOT NULL DEFAULT 'Pending' CHECK(human_review IN ('Pending','Pass','Fail')),error text,created_at timestamptz NOT NULL DEFAULT now());
GRANT SELECT,UPDATE ON public.evaluation_results TO authenticated; GRANT ALL ON public.evaluation_results TO service_role;
ALTER TABLE public.evaluation_results ENABLE ROW LEVEL SECURITY;
CREATE POLICY admin_eval_read ON public.evaluation_results FOR SELECT TO authenticated USING(public.has_role(auth.uid(),'admin'));
CREATE POLICY admin_eval_review ON public.evaluation_results FOR UPDATE TO authenticated USING(public.has_role(auth.uid(),'admin')) WITH CHECK(public.has_role(auth.uid(),'admin'));
CREATE INDEX eval_case_time ON public.evaluation_results(case_id,created_at DESC);
CREATE FUNCTION public.match_knowledge(_embedding double precision[],_limit integer DEFAULT 6) RETURNS TABLE(chunk_id uuid,document_id text,title text,content text,version text,similarity double precision) LANGUAGE sql STABLE SECURITY INVOKER SET search_path=public AS $$ SELECT c.id,d.id,d.title,c.content,c.version,(SELECT sum(e.v*q.v)/NULLIF(sqrt(sum(e.v*e.v))*sqrt(sum(q.v*q.v)),0) FROM unnest(c.embedding) WITH ORDINALITY e(v,i) JOIN unnest(_embedding) WITH ORDINALITY q(v,i) USING(i)) AS similarity FROM public.knowledge_chunks c JOIN public.knowledge_documents d ON d.id=c.document_id WHERE d.status='Approved' AND d.processing_status='Indexed' AND c.version=d.version AND d.indexed_version=d.version AND cardinality(c.embedding)=cardinality(_embedding) ORDER BY similarity DESC NULLS LAST LIMIT least(greatest(_limit,1),10) $$;
REVOKE EXECUTE ON FUNCTION public.match_knowledge(double precision[],integer) FROM PUBLIC,anon; GRANT EXECUTE ON FUNCTION public.match_knowledge(double precision[],integer) TO authenticated,service_role;
CREATE FUNCTION public.reserve_miles_request(_user uuid,_thread uuid,_question text,_key uuid) RETURNS uuid LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$ DECLARE rid uuid; BEGIN PERFORM pg_advisory_xact_lock(hashtext(_user::text)); IF EXISTS(SELECT 1 FROM public.ai_requests WHERE request_key=_key) THEN RAISE EXCEPTION 'Duplicate request. Reload to inspect its outcome.'; END IF; IF (SELECT count(*) FROM public.ai_requests WHERE user_id=_user AND created_at>now()-interval '1 minute')>=5 THEN RAISE EXCEPTION 'Please wait a minute before sending another request.'; END IF; INSERT INTO public.ai_requests(user_id,thread_id,question,request_key) VALUES(_user,_thread,_question,_key) RETURNING id INTO rid; RETURN rid; END $$;
REVOKE EXECUTE ON FUNCTION public.reserve_miles_request(uuid,uuid,text,uuid) FROM PUBLIC,anon,authenticated; GRANT EXECUTE ON FUNCTION public.reserve_miles_request(uuid,uuid,text,uuid) TO service_role;
INSERT INTO public.knowledge_documents(id,title,category,owner,summary,content,status,effective_date,updated_at) VALUES
('pto','Paid time off & leave policy','Employee Policies','People & Culture','Request time away with a clear, consistent approval process.',$doc$Purpose
Full-time regular employees receive 20 paid time off days per calendar year, accrued monthly. Part-time accrual is prorated to contracted hours. Volunteers do not accrue employee paid leave. This is synthetic Meridian Community Foundation demonstration content.

Requesting leave
Submit your request in the staff leave portal at least 10 business days before planned leave. Include dates, a handover note and the colleague covering urgent work. The direct manager reviews staffing and responds within 3 business days. Leave is not approved until written approval is recorded. For unexpected illness, notify your manager before the shift when possible; the advance notice rule does not apply.

Balances and escalation
Up to 5 unused days may carry into the following year and must be used by March 31. Contact People & Culture for balance discrepancies, exceptional circumstances or statutory protected leave. Never submit sensitive medical details in MILES.$doc$,'Approved','2026-01-01','2026-11-20'),
('onboarding','Volunteer onboarding guide','Volunteer Management','Volunteer Services','A safe, welcoming path from application to first shift.',$doc$Scope
All volunteers must complete onboarding before independent service. Volunteer Services owns the process and maintains a completion record. This is synthetic demonstration content.

Before the first shift
Complete an application, attend a coordinator interview and sign the code of conduct, confidentiality agreement and role description. Unsupervised roles involving children or vulnerable adults require a completed background check before placement. The coordinator verifies clearance; volunteers may not self-certify.

Orientation
Attend a 2-hour orientation covering safeguarding, incident reporting, accessibility and program boundaries. Complete safeguarding training and emergency procedures review. A supervisor provides a site tour, confirms exits and assigns a trained buddy. The first two shifts are supervised.

Approval and records
The coordinator confirms all steps before marking the volunteer active. Incomplete applicants remain pending and cannot work independently. Contact Volunteer Services for accessibility needs or delays. Background check details stay in the restricted system, never chat. Refresh safeguarding training annually and notify the coordinator when your role changes.$doc$,'Approved','2026-01-01','2026-11-20'),
('incident','Workplace incident reporting','Safety and Incident Reporting','Operations & Safety','Report incidents promptly and protect confidential information.',$doc$Immediate response
If anyone is in immediate danger, call the local emergency number first. Move to safety and alert the site supervisor. Do not place yourself at risk to investigate. Provide first aid only within your training.

Reporting
Report injuries, harassment, near misses and safeguarding concerns to Operations & Safety as soon as safe and within 24 hours. Complete the secure incident form with time, location, factual observations and immediate actions. Avoid assumptions and unnecessary personal details. Do not enter identifying incident information into MILES.

Escalation
If your supervisor is involved, report directly to People & Culture or the Executive Director. Safeguarding concerns go immediately to the safeguarding lead; do not wait for the general deadline. Retaliation for good-faith reports is prohibited.

Follow-up
Operations acknowledges a report within 1 business day and assigns an authorized reviewer. Records are restricted to legitimate need-to-know access. Near misses follow the same reporting process. This is synthetic demonstration content.$doc$,'Approved','2026-01-01','2026-11-20'),
('expenses','Expense reimbursement policy','Finance and Reimbursement','Finance','Eligible expenses, required receipts and approval timelines.',$doc$Eligible expenses
Meridian reimburses reasonable pre-approved business travel, program supplies and authorized training. Personal purchases, alcohol, fines and unapproved upgrades are excluded. Active volunteers require their coordinator's prior written approval.

Limits and evidence
Approved business travel meals are reimbursed at actual cost up to $35 per person per day. Itemized receipts and a documented business purpose are required. Mileage uses the current Finance mileage schedule; this document does not state a numeric rate. Obtain prior written approval before spending more than $250 on one purchase.

Submitting a claim
Submit the expense form and receipts to Finance within 30 calendar days. Your manager or volunteer coordinator approves the business purpose; Finance checks compliance. Approved claims are paid within 10 business days after final approval. Missing receipts need a signed Finance-approved exception.

Exceptions
No one may approve their own claim. Grant restrictions take precedence. Submit disputes to the Finance lead. This is synthetic demonstration content.$doc$,'Approved','2026-01-01','2026-11-20'),
('housing','Emergency housing assistance protocol','Community Programs','Community Programs','A compassionate, safety-first referral process.',$doc$First contact
Listen respectfully and ask whether the person is currently safe. In an immediate emergency, contact emergency services. Do not promise housing, money, a bed or priority placement. Meridian offers referrals and case coordination, not guaranteed shelter.

Referral process
With consent, connect the person to the Community Programs duty coordinator Monday through Friday, 9:00 am–5:00 pm. The coordinator checks verified local pathways and explains eligibility directly. Outside these hours, suggest local 211 information service where available. If unavailable, consult the verified local resource directory; never invent contact numbers.

Privacy and documentation
Collect only minimum information required for the referral and store it in the restricted case system. Never record case details in MILES. Explain sharing and obtain consent unless immediate safety obligations require escalation.

Follow-up
Offer follow-up within 2 business days with contact permission. Placements must be confirmed by providers because capacity changes. Escalate safeguarding concerns immediately. This is synthetic demonstration content.$doc$,'Approved','2026-01-01','2026-11-20'),
('benefits','Employee benefits handbook','Benefits','People & Culture','Eligibility and enrollment for employee benefits.',$doc$Eligibility
Regular employees contracted for at least 24 hours per week qualify from the first day of the month following 30 calendar days of employment. Volunteers and contractors are not eligible for employee benefits.

Enrollment
People & Culture sends an invitation through the secure benefits portal. Complete enrollment within 30 days of becoming eligible. The program includes health coverage, employee assistance and professional development support. Coverage terms and dependent eligibility must be verified against plan documents; premiums and medical coverage amounts are not specified here.

Changes
Report qualifying life events privately to People & Culture within 30 days. Do not include medical, dependent or identification details in MILES. Annual enrollment dates are announced each year, not fixed here.

Support
Contact People & Culture for missing invitations or eligibility questions. Provider plan documents govern disputes. Paid leave has a separate policy. This handbook cannot authorize exceptions or guarantee insurance claims. Synthetic demonstration content only.$doc$,'Approved','2026-01-01','2026-11-20'),
('safeguarding','Safeguarding & duty of care','Safety and Incident Reporting','Safeguarding Lead','Protecting children and vulnerable community members.',$doc$Responsibilities
All employees and volunteers must maintain professional boundaries and protect children and vulnerable adults. Complete safeguarding training before direct service and refresh annually. Unsupervised roles require cleared background checks.

Recognizing a concern
Listen calmly without leading questions and never promise secrecy. Record only factual observations in the secure incident system. Do not investigate independently or contact an alleged offender. Never share identifying information in MILES.

Immediate action
In immediate danger call emergency services. Notify the safeguarding lead immediately once safe, even with incomplete details. If the lead is implicated or unavailable, contact the Executive Director. The lead assesses reporting obligations with appropriate authorities; this demonstration policy does not replace applicable law.

Boundaries and follow-up
Use approved channels and site supervision rules; avoid private arrangements. The lead restricts report access and coordinates follow-up. Good-faith reports are protected from retaliation. Ordinary incidents follow the incident reporting policy while safeguarding receives immediate escalation. Synthetic demonstration content.$doc$,'Approved','2026-01-01','2026-11-20'),
('purchasing','Purchasing & vendor approvals','Standard Operating Procedures','Operations','Responsible purchasing from request to approval.',$doc$Before purchasing
Confirm a budget line, business purpose and grant restrictions. Purchases above $250 require prior written approval from the budget owner. Above $1,000, obtain two comparable written quotes unless Finance documents an exception. Thresholds include expected taxes and delivery.

Vendors
Operations verifies vendor contacts; Finance confirms payment instructions using an independently verified channel. Do not accept banking changes solely by email. Declare conflicts before selection. Anyone with a conflict must not approve that purchase.

Orders and delivery
Use an approved purchase order where applicable. Keep approvals, quotes and delivery records in the purchasing system. Confirm receipt before invoicing. Splitting purchases to avoid thresholds is prohibited.

Personal payment
Pre-approved personal purchases follow reimbursement rules, including itemized receipts and submission within 30 days. Reimbursement does not replace prior approval. Escalate urgent exceptions before committing funds. MILES cannot approve purchases or provide payment account details. This is synthetic demonstration content.$doc$,'Approved','2026-01-01','2026-11-20'),
('training','Staff orientation checklist','Training and Onboarding','People & Culture','The essentials for a confident first month.',$doc$Before arrival
People & Culture confirms role, manager and start date. IT prepares an individual account and approved device. Never share passwords or send identity documents through MILES.

First day
The manager explains the role and leave and expense systems. Review conduct, incident reporting, confidentiality and emergency procedures. Operations provides a site tour and accessible evacuation arrangements.

First week
Complete security awareness and safeguarding training before direct community service. Read leave, expense and confidentiality policies. Meet the program coordinator and review referral boundaries. The manager assigns a buddy and records checklist completion.

First month
Hold a check-in at 30 calendar days to review role expectations, training gaps and support. Benefits eligibility follows its separate rules, not the orientation date. Staff with incomplete required training cannot perform restricted tasks independently. The manager and People & Culture agree on a completion plan. Store employment records in the restricted HR system. This checklist is synthetic demonstration content with no real records.$doc$,'Approved','2026-01-01','2026-11-20'),
('privacy','Confidentiality & data handling','Employee Policies','Operations & Safety','Minimum necessary access to organizational information.',$doc$Data principles
Collect only necessary information for an approved purpose. Access community member and personnel records only when your role requires it. Use authorized systems and individual accounts, never shared credentials. Synthetic content can be discussed in MILES; real employee or community member information must not be entered.

Sharing
Verify recipient and business need. Use approved secure channels and obtain consent where required. Do not copy restricted records to personal email, removable drives or public AI services. Refer external requests to Operations.

Retention
Use the current retention schedule in the restricted records system. No universal retention period is specified here. Ask Operations when a category is missing. Suspend deletion when an authorized legal hold applies.

Incidents
Report loss, unauthorized disclosure or account compromise immediately to Operations & Safety. Follow emergency procedures first for immediate danger. Never post identifying details in chat. Operations coordinates containment and authorized advice. Synthetic demonstration content; no compliance certification is claimed.$doc$,'Approved','2026-01-01','2026-11-20'),
('programs','Community program referral guide','Community Programs','Community Programs','Consistent referrals with informed consent.',$doc$Available pathways
Meridian coordinates food access, housing referrals and community learning referrals. Participation depends on provider criteria and capacity. Never guarantee eligibility, placement or benefit amounts.

Assessment
Ask respectfully about requested support and accessibility needs. Explain Meridian's service limits. Obtain consent before sharing minimum necessary information with partners. Never request sensitive case details in MILES; use the restricted case system.

Referral
Check the verified resource directory and confirm the provider accepts referrals. The coordinator manages referrals Monday through Friday, 9:00 am–5:00 pm. Urgent housing needs use the emergency protocol, not the routine queue. Immediate safety concerns go to emergency services.

Follow-up
Offer follow-up within 2 business days with consent. Record outcomes in the case system without unnecessary duplication. If a provider cannot help, ask the coordinator for another verified pathway. Escalate safeguarding immediately. Never invent names, contact details or eligibility. This is synthetic demonstration content, not a guarantee of actual assistance.$doc$,'Approved','2026-01-01','2026-11-20'),
('volunteer-conduct','Volunteer code of conduct','Volunteer Management','Volunteer Services','Shared expectations for respectful, reliable service.',$doc$Our expectations
Treat colleagues and community members with dignity, respect accessibility and cultural differences, and protect confidentiality. Harassment, discrimination and retaliation are prohibited. Represent Meridian only within your assigned role; do not promise services, approve spending or speak to media on its behalf.

Attendance
Confirm shifts with the coordinator and give prompt notice if unavailable. Never arrange unapproved replacements for roles needing clearance or training. Sign in and out using the attendance system.

Boundaries
Use organizational channels and safeguarding supervision rules. Avoid significant personal gifts or private arrangements with community members. Ask the coordinator about potential conflicts before continuing.

Concerns and support
Follow incident reporting rules; safeguarding concerns need immediate escalation. The coordinator may pause an assignment during fair review. Complete onboarding before independent service and renew annual safeguarding training. Background checks and identifying details remain in restricted systems, not MILES. This is synthetic demonstration content and contains no real volunteer records.$doc$,'Approved','2026-01-01','2026-11-20');